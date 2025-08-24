import router from '@/router'
// PRODUCTION
// const BASE_URL = 'https://parqueapp.eleueleo.com/api';
// DEVELOP
const BASE_URL = 'http://localhost:8000/api';

function request(endpoint, { method = 'GET', data = null, headers = {} } = {}) {
    const isFormData = data instanceof FormData;

    const options = {
        method,
        headers: isFormData
            ? { ...headers } // No incluir Content-Type si es FormData
            : {
                'Content-Type': 'application/json',
                ...headers,
            },
    };

    if (data) {
        options.body = isFormData ? data : JSON.stringify(data);
        console.log(`Payload (${isFormData ? 'FormData' : 'JSON'}):`, isFormData ? '[FormData]' : options.body);
    }

    return fetch(`${BASE_URL}${endpoint}`, options)
        .then(async response => {
            const contentType = response.headers.get('Content-Type') || '';

            if (!response.ok) {
                if (response.status === 401) {
                    router.push('/login')
                }
                if (contentType.includes('application/json')) {
                    const errorData = await response.json();
                    const firstErrorKey = Object.keys(errorData)[0];
                    const errorMessage = errorData[firstErrorKey] && Array.isArray(errorData[firstErrorKey]) ? errorData[firstErrorKey][0] : "Ocurrió un error inesperado.";
                    throw new Error(errorMessage);
                } else {
                    throw new Error(`Error ${response.status}: Ocurrió un problema en el servidor. Intenta más tarde.`);
                }
            }

            return response.status === 204 ? null : response.json();
        })
        .catch(error => {
            console.error('Fetch error:', error.message);
            return Promise.reject(error.message);
        });
}


export function useHttpClient() {
    return {
        get: (endpoint, headers = {}) => request(endpoint, { method: 'GET', headers }),
        post: (endpoint, data, headers = {}) => request(endpoint, { method: 'POST', data, headers }),
        put: (endpoint, data, headers = {}) => request(endpoint, { method: 'PUT', data, headers }),
        patch: (endpoint, data, headers = {}) => request(endpoint, { method: 'PATCH', data, headers }),
        del: (endpoint, headers = {}) => request(endpoint, { method: 'DELETE', headers }),
    };
}
