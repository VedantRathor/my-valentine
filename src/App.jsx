import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noClicks, setNoClicks] = useState(0);

  const handleNoClick = () => {
    setNoClicks(noClicks + 1);
  };

  return (
    <div className="container">
      {!accepted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="card"
        >
          <h1 className="title">Avishi💘 Will you be my Permanent Valentine? 💘</h1>

          <div className="buttons">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="yes"
              onClick={() => setAccepted(true)}
            >
              YES ❤️
            </motion.button>

            <motion.button
              animate={{
                x: noClicks * (Math.random() * 200 - 100),
                y: noClicks * (Math.random() * 200 - 100),
                rotate: noClicks * 20,
              }}
              transition={{ type: "spring", stiffness: 150 }}
              className="no"
              onClick={handleNoClick}
            >
              NO 😭
            </motion.button>
          </div>

          {noClicks > 0 && (
            <p className="warning">
              {noClicks === 1
                ? "No is not allowed 😤 try again..."
                : noClicks === 2
                ? "Bro... you can’t say no 💀"
                : noClicks === 3
                ? "NO button is running away now 😭"
                : "Stop clicking NO 😡 YES is the only option!!"}
            </p>
          )}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="love-screen"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="heart"
          >
            ❤️
          </motion.div>

          <h2 className="love-quote">
            "Forever is a long time, but I wouldn’t mind spending it with you."
          </h2>
        </motion.div>
      )}
    </div>
  );
}

export default App;