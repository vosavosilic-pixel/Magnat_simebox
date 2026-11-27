const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: process.env.MC_HOST,
  port: parseInt(process.env.MC_PORT || '25565'),
  username: process.env.MC_USERNAME || 'MagnatBot',
  version: process.env.MC_VERSION || '1.20.1',
  auth: 'offline'
})

bot.on('login', () => {
  console.log('Бот зашёл на сервер!')
})

bot.on('spawn', () => {
  console.log('Бот заспавнился')
  bot.chat('Привет! Я бот Магната, я в сети!')
})

bot.on('chat', (username, message) => {
  if (username === bot.username) return
  if (message === '!привет') {
    bot.chat(`Привет, ${username}!`)
  }
  if (message === '!помощь') {
    bot.chat('Команды: !привет, !помощь, !координаты')
  }
  if (message === '!координаты') {
    const pos = bot.entity.position
    bot.chat(`Я на ${Math.floor(pos.x)} ${Math.floor(pos.y)} ${Math.floor(pos.z)}`)
  }
})

bot.on('error', (err) => console.log(err))
bot.on('end', () => console.log('Бот отключился'))
