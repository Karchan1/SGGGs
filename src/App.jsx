import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot } from 'lucide-react'

export default function NeuroOS() {
  const [chat, setChat] = useState([
    { role: 'system', text: 'NeuroOS помощник готов. Чем могу помочь?' },
    { role: 'user', text: 'Спланируй мой учебный день и тренировки.' },
    { role: 'assistant', text: 'Математика 2ч, ОПИ 1.5ч, тренировка 1ч.' },
  ])

  const [input, setInput] = useState('')

  const sendMessage = () => {
    if (!input.trim()) return
    setChat([...chat, { role: 'user', text: input }, { role: 'assistant', text: 'Принято. Добавил в план.' }])
    setInput('')
  }

  return (
    <div className=\"min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-900 p-6\">
      <header className=\"flex items-center gap-2 mb-6\">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className=\"w-10 h-10 bg-blue-100 rounded-full grid place-items-center\">
          <Bot className=\"w-6 h-6\" />
        </motion.div>
        <h1 className=\"text-2xl font-bold\">NeuroOS</h1>
      </header>

      <main className=\"max-w-xl mx-auto space-y-4\">
        <div className=\"border rounded-lg p-4 bg-white shadow-sm h-72 overflow-y-auto\">
          {chat.map((m, i) => (
            <div key={i} className={\`mb-2 text-sm \${m.role === 'assistant' ? 'text-blue-600' : 'text-gray-800'}\`}>
              <span className=\"font-medium mr-2\">{m.role}:</span>{m.text}
            </div>
          ))}
        </div>

        <div className=\"flex gap-2\">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className=\"flex-1 border rounded-lg px-3 py-2\"
            placeholder=\"Напишите сообщение...\"
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} className=\"px-4 py-2 bg-blue-500 text-white rounded-lg\">Отправить</button>
        </div>
      </main>
    </div>
  )
}
