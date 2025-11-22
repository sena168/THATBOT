const OpenAI = require('openai');
require('dotenv').config();

async function testMegaLLM() {
    try {
        console.log('Testing MegaLLM API...');
        console.log('API Key:', process.env.MEGALLM_API_KEY);
        console.log('Base URL:', process.env.MEGALLM_BASE_URL);

        const client = new OpenAI({
            baseURL: process.env.MEGALLM_BASE_URL,
            apiKey: process.env.MEGALLM_API_KEY
        });

        // Test multiple models from the available list
        const modelsToTest = [
            'deepseek-chat', // Try common DeepSeek model name
            'qwen',
            'mistral',
            'llama', // Try 'llama' instead of 'lama'
            'minimax',
            'gpt-3.5-turbo' // Try a common OpenAI model
        ];

        for (const model of modelsToTest) {
            console.log(`\nTesting model: ${model}`);
            
            try {
                const response = await client.chat.completions.create({
                    model: model,
                    messages: [
                        { role: 'user', content: 'Hello, can you respond with a short greeting?' }
                    ],
                    max_tokens: 50
                });

                console.log('✅ API Response Successful!');
                console.log('Response:', response.choices[0].message.content);
                console.log('Usage:', response.usage);
                break; // Stop if one model works
                
            } catch (error) {
                console.log(`❌ Model ${model} failed:`, error.message);
                if (error.response && error.response.status === 402) {
                    console.log('This model requires premium credits.');
                }
            }
        }

    } catch (error) {
        console.error('❌ General API Error:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
    }
}

testMegaLLM();