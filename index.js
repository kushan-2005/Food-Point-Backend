import express from 'express'
import cors from 'cors'
import mongoConnection from './DB.js'
import userRoutes from "./routes/userRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import feedbackRoutes from "./routes/feedbackRoutes.js"
import paymentRoutes from "./routes/paymentRoutes.js"
import adminAuthRoutes from "./routes/adminAuthRoutes.js"
import adminUserRoutes from "./routes/adminUserRoutes.js"
import categoryRoutes from "./routes/categoryRoutes.js"
import productRoutes from "./routes/productRoutes.js"

const app = express()
app.use(express.json())

mongoConnection()

app.use(cors())

const PORT = 9000

// test api
app.get("/test", (req, res) => {
  res.send("Hi I am backend!")
})

app.use("/users", userRoutes)
app.use("/api/users", userRoutes)

app.use("/auth", authRoutes)
app.use("/api/auth", authRoutes)

app.use("/orders", orderRoutes)
app.use("/api/orders", orderRoutes)

app.use("/feedback", feedbackRoutes)
app.use("/api/feedback", feedbackRoutes)

app.use("/payment", paymentRoutes)
app.use("/api/payment", paymentRoutes)

app.use("/admin/auth", adminAuthRoutes)
app.use("/api/admin", adminAuthRoutes)

app.use("/admin", adminUserRoutes)
app.use("/api/admin/users", adminUserRoutes)

app.use("/categories", categoryRoutes)
app.use("/api/categories", categoryRoutes)

app.use("/products", productRoutes)
app.use("/api/products", productRoutes)

app.listen(PORT, () => {
  console.log("Backend running on port " + PORT)
})