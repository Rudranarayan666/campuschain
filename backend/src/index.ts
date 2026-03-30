import app from './server'

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`[v0] CampusChain Backend running on http://localhost:${PORT}`)
})
