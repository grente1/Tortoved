document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт Тортовед загружен');
    
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Форма отправлена');
            
            let txtContent = 'ЗАЯВКА С САЙТА ТОРТОВЕД\n';
            txtContent += '========================\n';
            txtContent += 'Дата: ' + new Date().toLocaleString() + '\n\n';
            
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                if (input.name && input.value.trim()) {
                    const fieldName = getFieldName(input.name);
                    txtContent += fieldName + ': ' + input.value.trim() + '\n';
                }
            });
            
            txtContent += '\n========================\n';
            txtContent += 'Спасибо за вашу заявку!';
            
            console.log('Содержимое файла:', txtContent);
            
            downloadTXT(txtContent, 'zayavka-tortoved.txt');
            
            showSuccessMessage(form);
        });
    });
    
    function getFieldName(fieldId) {
        const names = {
            'name': 'Имя',
            'phone': 'Телефон', 
            'email': 'Email',
            'event': 'Тип мероприятия',
            'message': 'Дополнительная информация'
        };
        return names[fieldId] || fieldId;
    }
    
    function downloadTXT(content, filename) {
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
    
    function showSuccessMessage(form) {
        form.innerHTML = `
            <div class="text-center py-4">
                <div class="mb-3">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                              stroke="#28a745" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <h3 class="text-success mb-3">Спасибо за вашу заявку!</h3>
                <p class="mb-3">Мы получили ваши данные и свяжемся с вами в ближайшее время.</p>
                <p class="text-muted small">Файл с данными заявки был автоматически скачан.</p>
                <button type="button" class="btn btn-outline-primary mt-3" onclick="location.reload()">
                    Отправить новую заявку
                </button>
            </div>
        `;
        
        form.classList.add('border', 'border-success', 'rounded', 'p-4');
    }
});