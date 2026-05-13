document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('link-checker-form');
    const input = document.getElementById('url-input');
    const result = document.getElementById('checker-result');

    if (!form || !input || !result) return;

    function normalizeUrl(value) {
        const trimmed = value.trim();
        if (!trimmed) return null;
        return trimmed;
    }

    function isSuspicious(url) {
        const lower = url.toLowerCase();
        const suspiciousKeywords = [
            'login', 'verify', 'confirm', 'update', 'secure', 'account', 'webscr', 'banking', 'pay', 'boleto', 'pagamento'
        ];

        if (!lower.startsWith('http://') && !lower.startsWith('https://')) {
            return 'O link não começa com https:// ou http://, cuidado ao clicar.';
        }

        try {
            const parsed = new URL(url);
            const hostname = parsed.hostname;

            if (/^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
                return 'O endereço usa um IP em vez de um domínio. Isso é um sinal comum de fraude.';
            }

            if (hostname.includes('bit.ly') || hostname.includes('tinyurl') || hostname.includes('ow.ly')) {
                return 'URLs encurtadas podem esconder destinos maliciosos. Recomenda-se cautela.';
            }

            for (const keyword of suspiciousKeywords) {
                if (lower.includes(keyword)) {
                    return `O link contém o termo "${keyword}". Isso pode indicar uma tentativa de phishing.`;
                }
            }
        } catch (error) {
            return 'O link informado não parece válido. Verifique se está completo e sem erros.';
        }

        return null;
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const value = normalizeUrl(input.value);
        if (!value) {
            result.textContent = 'Por favor, insira um link para análise.';
            result.className = 'checker-result suspicious';
            return;
        }

        const suspiciousMessage = isSuspicious(value);
        if (suspiciousMessage) {
            result.textContent = `Atenção: ${suspiciousMessage}`;
            result.className = 'checker-result suspicious';
        } else {
            result.textContent = 'O link parece legítimo, mas recomendamos verificar o domínio e evitar clicar em mensagens suspeitas.';
            result.className = 'checker-result safe';
        }
    });
});
