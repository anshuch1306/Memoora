
import React, { useState } from "react";
import NoteContext from "./noteContext";
import axios from "axios";

const NoteState = (props) => {
  const [note, setNote] = useState([]);

  const host = "http://localhost:3000";

  // Fetch all notes belonging to the logged-in user
  const getNotes = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setNote([]);
        return;
      }

      const response = await axios.get(
        `${host}/api/notes/fetchnotes`,
        {
          headers: {
            "auth-token": token
          }
        }
      );

      setNote(response.data);
    } catch (error) {
      console.error(
        "Error fetching notes:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <NoteContext.Provider value={{ note, setNote, getNotes }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
