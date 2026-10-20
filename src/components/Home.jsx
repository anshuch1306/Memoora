
import React, { useState, useContext } from 'react';
import Notes from './Notes';
import NoteContext from '../contextapi/noteContext';
import axios from 'axios';

export default function Home() {
  const { getNotes } = useContext(NoteContext);

  const [note, setNote] = useState({
    title: '',
    description: '',
    tag: 'General'
  });

  const [adding, setAdding] = useState(false);

  const handleChange = (e) => {
    setNote({
      ...note,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAdding(true);

    try {
      const token = localStorage.getItem('token');

      await axios.post(
        'http://localhost:3000/api/notes/addnote',
        note,
        {
          headers: {
            'auth-token': token
          }
        }
      );

      setNote({
        title: '',
        description: '',
        tag: 'General'
      });

      await getNotes();
      alert('Your note has been saved!');
    } catch (error) {
      console.error(
        'Error adding note:',
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.error ||
        'Could not add note. Please log in again and try.'
      );
    } finally {
      setAdding(false);
    }
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#fcf8f3',
        padding: '36px 0 60px'
      }}
    >
      <div className="container">

        {/* Welcome section */}
        <section className="mb-5 text-center">
          <p
            style={{
              color: '#a4778d',
              letterSpacing: '2px',
              fontSize: '12px',
              fontWeight: '700',
              textTransform: 'uppercase'
            }}
          >
            YOUR LITTLE CORNER OF CALM ✿
          </p>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 5vw, 46px)',
              color: '#493b45',
              marginBottom: '10px'
            }}
          >
            Your thoughts, your space.
          </h1>

          <p style={{ color: '#8a7c84', fontSize: '16px' }}>
            Collect your thoughts, one little note at a time.
          </p>
        </section>

        {/* Centered Add Note form */}
        <section
          style={{
            width: '100%',
            maxWidth: '760px',
            marginInline: 'auto',
            background: '#fffdfb',
            border: '1px solid #eadfe3',
            borderRadius: '24px',
            padding: 'clamp(20px, 4vw, 32px)',
            marginBottom: '48px',
            boxShadow: '0 8px 30px rgba(112, 78, 94, 0.06)'
          }}
        >
          <div className="d-flex align-items-center gap-3 mb-4">
            <div
              style={{
                background: '#f8e7ec',
                borderRadius: '15px',
                width: '48px',
                height: '48px',
                display: 'grid',
                placeItems: 'center',
                fontSize: '23px',
                flexShrink: 0
              }}
            >
              ✎
            </div>

            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '25px',
                  margin: 0,
                  color: '#493b45'
                }}
              >
                Create a little note
              </h2>

              <small style={{ color: '#8a7c84' }}>
                Save something worth remembering.
              </small>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label
                htmlFor="note-title"
                className="form-label"
                style={{ color: '#65535e', fontWeight: '600' }}
              >
                Note title
              </label>

              <input
                id="note-title"
                type="text"
                className="form-control"
                name="title"
                placeholder="Give your thought a name..."
                value={note.title}
                onChange={handleChange}
                minLength={3}
                required
                style={{
                  background: '#fdf9f7',
                  border: '1px solid #eadfe3',
                  borderRadius: '12px',
                  padding: '12px 14px'
                }}
              />
            </div>

            <div className="mb-3">
              <label
                htmlFor="note-description"
                className="form-label"
                style={{ color: '#65535e', fontWeight: '600' }}
              >
                Your thoughts
              </label>

              <textarea
                id="note-description"
                className="form-control"
                name="description"
                rows="4"
                placeholder="Write whatever is on your mind..."
                value={note.description}
                onChange={handleChange}
                minLength={5}
                required
                style={{
                  background: '#fdf9f7',
                  border: '1px solid #eadfe3',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  resize: 'vertical'
                }}
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="note-tag"
                className="form-label"
                style={{ color: '#65535e', fontWeight: '600' }}
              >
                Category
              </label>

              <input
                id="note-tag"
                type="text"
                className="form-control"
                name="tag"
                placeholder="e.g. Ideas, Personal, College"
                value={note.tag}
                onChange={handleChange}
                style={{
                  background: '#fdf9f7',
                  border: '1px solid #eadfe3',
                  borderRadius: '12px',
                  padding: '12px 14px'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={adding}
              className="btn"
              style={{
                background: '#e9d4df',
                color: '#65465a',
                borderRadius: '12px',
                padding: '12px 22px',
                fontWeight: '700',
                border: 'none',
                opacity: adding ? 0.7 : 1
              }}
            >
              {adding ? 'Saving...' : '＋ Save my note'}
            </button>
          </form>
        </section>

        {/* Notes collection */}
        <section>
          <div className="text-center mb-4">
            <p
              style={{
                color: '#a4778d',
                fontSize: '12px',
                letterSpacing: '2px',
                fontWeight: '700',
                textTransform: 'uppercase',
                marginBottom: '8px'
              }}
            >
              YOUR COLLECTION
            </p>

            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '32px',
                color: '#493b45'
              }}
            >
              Little things you've saved
            </h2>
          </div>

          <Notes />
        </section>
      </div>
    </main>
  );
}
