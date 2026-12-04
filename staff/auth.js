// ============================================
// Staff Authentication - Password Protection
// クライアントサイドハッシュ認証（GitHub Pages対応）
// ============================================

/**
 * パスワード認証機能
 * スタッフ専用ページへのアクセス制御
 * 
 * セキュリティ:
 * - パスワードはSHA-256でハッシュ化
 * - デベロッパーツールで見てもハッシュ値しか分からない
 * - 元のパスワードを推測することは困難
 * - GitHub Pagesで動作可能
 */
(function() {
    // パスワードのハッシュ値（SHA-256）
    // 変更方法: SETUP_HASH.md を参照
    const PASSWORD_HASH = '702f7c92c0866d174f3c051e50678e10bcb1dda3be7af6f5a53e7f7a38385281';
    
    const passwordOverlay = document.getElementById('passwordOverlay');
    const mainContent = document.getElementById('mainContent');
    const passwordInput = document.getElementById('passwordInput');
    const passwordBtn = document.getElementById('passwordBtn');
    const passwordError = document.getElementById('passwordError');
    
    // セッションストレージでログイン状態を保持
    if (sessionStorage.getItem('staffLoggedIn') === 'true') {
        showMainContent();
    }
    
    // Enterキーでログイン
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    // ログインボタン
    passwordBtn.addEventListener('click', checkPassword);
    
    /**
     * SHA-256ハッシュ関数
     * 入力されたパスワードをハッシュ化
     */
    async function sha256(message) {
        const msgBuffer = new TextEncoder().encode(message);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    }
    
    /**
     * パスワードをチェック
     */
    async function checkPassword() {
        const inputValue = passwordInput.value;
        
        // 空のパスワードチェック
        if (!inputValue) {
            showError('パスワードを入力してください');
            return;
        }
        
        // ローディング状態
        passwordBtn.disabled = true;
        passwordBtn.textContent = '確認中...';
        
        try {
            // 入力されたパスワードをハッシュ化
            const inputHash = await sha256(inputValue);
            
            // ハッシュ値を比較
            if (inputHash === PASSWORD_HASH) {
                // 認証成功
                sessionStorage.setItem('staffLoggedIn', 'true');
                showMainContent();
            } else {
                // 認証失敗
                showError('パスワードが正しくありません');
            }
        } catch (error) {
            console.error('認証エラー:', error);
            showError('認証処理中にエラーが発生しました');
        } finally {
            // ローディング状態を解除
            passwordBtn.disabled = false;
            passwordBtn.textContent = 'ログイン';
        }
    }
    
    /**
     * エラーメッセージを表示
     */
    function showError(message) {
        passwordError.textContent = message;
        passwordError.classList.add('show');
        passwordInput.value = '';
        passwordInput.focus();
        
        // エラーメッセージを3秒後に非表示
        setTimeout(() => {
            passwordError.classList.remove('show');
        }, 3000);
    }
    
    /**
     * メインコンテンツを表示
     */
    function showMainContent() {
        passwordOverlay.style.display = 'none';
        mainContent.classList.remove('content-hidden');
    }
})();
