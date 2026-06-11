import admin from '../utils/firebase.js'

interface sendNotificationType {
    deviceToken: string;
    title: string;
    description: string
}

export class NotificationService {
    static async sendNotification({deviceToken, title, description}: sendNotificationType){
        const message = {
            notification: {
                title,
                description
            },
            token: deviceToken
        }

        try {
            const response = await admin.messaging().send(message)
            return response
        } catch (error) {
            throw error
        }

    }
}