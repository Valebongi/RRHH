import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config({ override: true })

const app = express()
const PORT = process.env.PORT || 3006

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'ai-service' }))
app.post('/api/chat', (req, res) => {
  // TODO: Implementar chat con Anthropic Claude
  res.json({ success: true, message: 'AI service placeholder' })
})

app.listen(PORT, () => console.log(`✅ AI Service en puerto ${PORT}`))

export default app
