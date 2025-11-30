// Template Loader - Memuat template dari file eksternal
// Harus dijalankan SEBELUM komponen Vue diregistrasi

(function() {
    var templatesToLoad = [
        { file: 'templates/stock-table.html', id: 'tpl-stock-table' },
        { file: 'templates/do-tracking.html', id: 'tpl-do-tracking' },
        { file: 'templates/order-form.html', id: 'tpl-order-form' }
    ];
    
    var loadedCount = 0;
    var totalTemplates = templatesToLoad.length;
    var allLoaded = false;
    
    function extractTemplateContent(html) {
        // Coba ekstrak konten dari tag script
        var scriptMatch = html.match(/<script[^>]*id="[^"]*"[^>]*>([\s\S]*?)<\/script>/i);
        if (scriptMatch && scriptMatch[1]) {
            return scriptMatch[1].trim();
        }
        
        // Coba tanpa atribut id
        var anyScriptMatch = html.match(/<script[^>]*type="text\/x-template"[^>]*>([\s\S]*?)<\/script>/i);
        if (anyScriptMatch && anyScriptMatch[1]) {
            return anyScriptMatch[1].trim();
        }
        
        // Jika tidak ada tag script, kembalikan apa adanya
        return html.trim();
    }
    
    function loadTemplate(templateFile, templateId) {
        return fetch(templateFile)
            .then(function(response) {
                if (!response.ok) {
                    throw new Error('Gagal memuat: ' + templateFile);
                }
                return response.text();
            })
            .then(function(html) {
                var content = extractTemplateContent(html);
                
                // Buat dan injeksikan elemen script
                var script = document.createElement('script');
                script.type = 'text/x-template';
                script.id = templateId;
                script.textContent = content;
                document.body.appendChild(script);
                
                loadedCount++;
                
                // Cek apakah semua template sudah dimuat
                if (loadedCount === totalTemplates) {
                    allLoaded = true;
                    // Kirim event bahwa template sudah siap
                    document.dispatchEvent(new CustomEvent('templatesLoaded'));
                }
            })
            .catch(function(error) {
                console.error('Error memuat template ' + templateFile + ':', error);
            });
    }
    
    // Muat semua template
    templatesToLoad.forEach(function(template) {
        loadTemplate(template.file, template.id);
    });
})();
