// YOLO模型压缩技术指南 - 主JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动监听和高亮功能
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        // 更新导航链接高亮
        navLinks.forEach(link => {
            link.classList.remove('text-blue-600', 'border-blue-600');
            link.classList.add('text-gray-700', 'border-transparent');
            
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.remove('text-gray-700', 'border-transparent');
                link.classList.add('text-blue-600', 'border-blue-600');
            }
        });
    });
    
    // 平滑滚动功能
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 初始化Mermaid图表
    if (typeof mermaid !== 'undefined') {
        mermaid.initialize({
            startOnLoad: true,
            theme: 'default',
            securityLevel: 'loose',
            fontFamily: "'Fira Code', 'JetBrains Mono', monospace"
        });
        mermaid.init(undefined, '.mermaid');
    }
    
    // 代码复制功能
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const codeBlock = this.parentElement.querySelector('code');
            if (codeBlock) {
                navigator.clipboard.writeText(codeBlock.textContent)
                    .then(() => {
                        const originalText = this.textContent;
                        this.textContent = '已复制!';
                        setTimeout(() => {
                            this.textContent = originalText;
                        }, 2000);
                    })
                    .catch(err => {
                        console.error('复制失败:', err);
                    });
            }
        });
    });
    
    console.log('YOLO模型压缩技术指南 - JavaScript初始化完成');
});