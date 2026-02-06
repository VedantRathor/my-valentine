import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

import bgImage from "./assets/image.png"; // <-- your image here

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noClicks, setNoClicks] = useState(0);

  const handleNoClick = () => {
    setNoClicks(noClicks + 1);
  };

  return (
    <div
      className="bg-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {!accepted ? (
        <motion.div
          className="question-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="title">💘 Will you be my Permanent Valentine? 💘</h1>

          <div className="buttons">
            <motion.button
              className="yes"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setAccepted(true)}
            >
              YES ❤️
            </motion.button>

            <motion.button
              className="no"
              animate={{
                x: noClicks * (Math.random() * 200 - 100),
                y: noClicks * (Math.random() * 200 - 100),
                rotate: noClicks * 20,
              }}
              transition={{ type: "spring", stiffness: 150 }}
              onClick={handleNoClick}
            >
              NO 😭
            </motion.button>
          </div>

          {noClicks > 0 && (
            <p className="warning">
              {noClicks === 1
                ? "No is not allowed 😤"
                : noClicks === 2
                ? "Bro… she can't say no 💀"
                : noClicks === 3
                ? "NO button is running away 😭"
                : "YES is the only option 😡❤️"}
            </p>
          )}
        </motion.div>
      ) : (
        <motion.div
          className="love-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="heart"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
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