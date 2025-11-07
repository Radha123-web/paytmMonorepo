

import express from "express";
import db from "@repo/db/client";
const app = express();

app.use(express.json())

app.post("/hdfcWebhook", async (req, res) => {
    //TODO: Add zod validation here?
    //TODO: HDFC bank should ideally send us a secret so we know this is sent by them
    const paymentInformation: {
        token: string;
        userId: string;
        amount: string
    } = {
        token: req.body.token,
        userId: req.body.user_identifier,
        amount: req.body.amount
    };

    try {
        await db.$transaction([
            db.balance.updateMany({
                where: {
                    userId: Number(paymentInformation.userId)
                },
                data: {
                    amount: {
                        // You can also get this from your DB
                        increment: Number(paymentInformation.amount)
                    }
                }
            }),
            db.onRampTransaction.updateMany({
                where: {
                    token: paymentInformation.token
                }, 
                data: {
                    status: "Success",
                }
            })
        ]);

        res.json({
            message: "Captured"
        })
    } catch(e) {
        console.error(e);
        res.status(411).json({
            message: "Error while processing webhook"
        })
    }

})

const PORT = Number(process.env.PORT) || 3003;

function tryListen(port: number, attemptsLeft = 5) {
    const server = app
        .listen(port)
        .on('listening', () => {
            console.log(`bank-webhook listening on port ${port}`);
        })
        .on('error', (err: any) => {
            if (err && err.code === 'EADDRINUSE' && attemptsLeft > 0) {
                console.warn(`Port ${port} in use, trying ${port + 1}...`);
                setTimeout(() => tryListen(port + 1, attemptsLeft - 1), 200);
            } else {
                console.error('Failed to start bank-webhook:', err);
                process.exit(1);
            }
        });
    return server;
}

tryListen(PORT);