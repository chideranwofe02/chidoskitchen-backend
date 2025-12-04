const express = require("express");
const dotenv = require("dotenv");
const cors=require("cors");
const connectDB = require("./config/db");
const {errorHandler} = require("./middlewares/errorMiddleware");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());
// Mount routes
app.use("/api/auth", require("./routes/authRoutes"));
// const Food = require("./models/Food");
app.use("/api/food/fetch", require("./routes/foodRoutes"))
// app.use("/api/foods", require("./routes/foodRoutes"));
// app.use("/api/orders", require("./routes/orderRoutes"));
// app.use("/api/subscriptions", require("./routes/subscriptionRoutes"));
app.use("/api/referrals", require("./routes/referralRoutes"));
// app.use("/api/wallet", require("./routes/walletRoutes"));
// app.use("/api/admin", require("./routes/adminRoutes"));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
