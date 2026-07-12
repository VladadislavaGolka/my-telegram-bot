const TelegramBot = require('node-telegram-bot-api').default;

const token = '8651658622:AAGi0Qh-z021IseOLwcPjIBVcgNrTMwC7Bo';
const bot = new TelegramBot(token, { polling: true });

const answers = [
    'Интересный вопрос! 🤔',
    'Я пока учусь, но скоро буду знать всё!',
    'Хм... Давай я подумаю над этим.',
    'Звучит здорово! Расскажи подробнее.',
    'Я простой бот, но я стараюсь! 😊',
    'Ого! Это правда?',
    'Мне нравится, как ты мыслишь!',
    'Давай поговорим об этом позже.',
    'Ты написал что-то умное!',
    'Я записал это в свой блокнот. 📓',
];

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Привет! Я твой бот. Напиши мне что-нибудь! 🤖');
});

bot.on('message', (msg) => {
    if (msg.text === '/start') return;
    
    const chatId = msg.chat.id;
    const randomAnswer = answers[Math.floor(Math.random() * answers.length)];
    bot.sendMessage(chatId, randomAnswer);
});

console.log('Бот запущен...');

bot.on('polling_error', (error) => {
    console.log('ОШИБКА:', error.message);
});
