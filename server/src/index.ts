import express from 'express'
import cors from 'cors'
import {NotificationService} from './services/notification.service.js'



const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))



app.get('/', async (req, res) => {
    const {deviceToken, title, description} = req.body
    const send = await NotificationService.sendNotification({deviceToken, title, description})

    res.status(200).json(send)
})
app.use()

app.listen(3000, () => {
    console.log('server on port 3000...')
})