import React, { useState } from "react";
import { BsEmojiSmileFill } from "react-icons/bs";
import { IoMdSend } from "react-icons/io";
import styled from "styled-components";
import EmojiPicker from "emoji-picker-react";

export default function ChatInput({ handleSendMsg }) {
  const [msg, setMsg] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleEmojiPickerhideShow = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleEmojiClick = (emojiObject) => {
    setMsg((prevMsg) => prevMsg + emojiObject.emoji);
  };

  const sendChat = (event) => {
    event.preventDefault();
    if (msg.length > 0) {
      handleSendMsg(msg);
      setMsg("");
    }
  };

  return (
    <Container>
      <div className="button-container">
        <div className="emoji">
          <BsEmojiSmileFill onClick={handleEmojiPickerhideShow} />
          {showEmojiPicker && <EmojiPicker onEmojiClick={handleEmojiClick} />}
        </div>
      </div>
      <form className="input-container" onSubmit={(event) => sendChat(event)}>
        <input
          type="text"
          placeholder="Type your message here..."
          onChange={(e) => setMsg(e.target.value)}
          value={msg}
        />
        <button type="submit">
          <IoMdSend />
        </button>
      </form>
    </Container>
  );
}
const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #080420;
  padding: 0.5rem 2rem;
  position: relative;

  .button-container {
    position: relative;
    
    .emoji {
      position: relative;
      display: flex;
      align-items: center;

      svg {
        font-size: 1.8rem;
        color: #ffff00c8;
        cursor: pointer;
        transition: transform 0.2s ease-in-out;

        &:hover {
          transform: scale(1.2);
        }
      }

      .emoji-picker-react {
        position: absolute;
        bottom: 45px; /* Positions it right above the smile emoji */
        left: 0;
        z-index: 10;
        background-color: #1e1e2e;
        box-shadow: 0 4px 10px rgba(154, 134, 243, 0.2);
        border-radius: 10px;
        width: 320px;
        transform-origin: bottom;
        transition: all 0.2s ease-in-out;

        .emoji-scroll-wrapper::-webkit-scrollbar {
          width: 5px;
          background-color: #1e1e2e;
        }

        .emoji-scroll-wrapper::-webkit-scrollbar-thumb {
          background-color: #9a86f3;
          border-radius: 10px;
        }

        .emoji-categories button {
          filter: contrast(0.7);
        }

        .emoji-search {
          background-color: #2a2a3d;
          border: 1px solid #9a86f3;
          color: white;
          padding: 0.5rem;
          border-radius: 5px;
        }

        .emoji-group::before {
          background-color: #1e1e2e;
          color: white;
        }
      }
    }
  }

  .input-container {
    flex-grow: 1;
    display: flex;
    align-items: center;
    background-color: #ffffff34;
    border-radius: 2rem;
    padding: 0.5rem 1rem;

    input {
      flex-grow: 1;
      background: transparent;
      color: white;
      border: none;
      font-size: 1.2rem;
      outline: none;
      padding: 0.5rem;

      &::selection {
        background-color: #9a86f3;
      }
    }

    button {
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #9a86f3;
      border: none;
      border-radius: 2rem;
      padding: 0.5rem 1rem;
      cursor: pointer;
      transition: background 0.2s ease-in-out;

      &:hover {
        background-color: #7c6de6;
      }

      svg {
        font-size: 1.8rem;
        color: white;
      }
    }
  }
`;
