
import React, { useContext, useEffect, useState } from 'react';
import NoteContext from '../contextapi/noteContext';
import axios from 'axios';

const pastelColors = ['#fff0f3', '#f0f4e9', '#f4effa', '#fff5e5'];

export default function Notes() {
  const { note, getNotes } = useContext(NoteContext);

  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [currentNote, setCurrentNote] = useState({
    id: '',
    title: '',
    description: '',
    tag: ''
  });

  useEffect(() => {
    getNotes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');

      await axios.delete(
        `http://localhost:3000/api/notes/deletenote/${id}`,
        { headers: { 'auth-token': token } }
      );

      await getNotes();
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(error.response?.data?.error || 'Could not delete note.');
    }
  };

  const handleEditClick = (item) => {
    setCurrentNote({
      id: item._id,
      title: item.title,
      description: item.description,
      tag: item.tag || ''
    });

    setShowModal(true);
  };

  const handleChange = (e) => {
    setCurrentNote({
      ...currentNote,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem('token');

      await axios.put(
        `http://localhost:3000/api/notes/updatenote/${currentNote.id}`,
        {
          title: currentNote.title,
          description: currentNote.description,
          tag: currentNote.tag
        },
        { headers: { 'auth-token': token } }
      );

      setShowModal(false);
      await getNotes();
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.error ||
        'Could not update note.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '8px 0' }}>
      {note.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '45px 20px',
            background: '#fffdfb',
            border: '1px dashed #dfcbd5',
            borderRadius: '22px'
          }}
        >
          <div style={{ fontSize: '38px', marginBottom: '12px' }}>✿</div>
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#65465a'
            }}
          >
            Your collection starts here
          </h3>
          <p style={{ color: '#8a7c84', marginBottom: 0 }}>
            Create your first little note above.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {note.map((item, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={item._id}>
              <article
                style={{
                  height: '100%',
                  minHeight: '230px',
                  display: 'flex',
                  flexDirection: 'column',
                  background: pastelColors[index % pastelColors.length],
                  border: '1px solid rgba(140, 105, 125, 0.13)',
                  borderRadius: '18px',
                  padding: '23px',
                  boxShadow: '0 5px 18px rgba(112, 78, 94, 0.05)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow =
                    '0 10px 24px rgba(112, 78, 94, 0.10)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow =
                    '0 5px 18px rgba(112, 78, 94, 0.05)';
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px'
                  }}
                >
                  <span style={{ color: '#9b7489', fontSize: '20px' }}>✿</span>

                  {item.tag && (
                    <span
                      style={{
                        fontSize: '12px',
                        color: '#76576a',
                        background: 'rgba(255,255,255,0.65)',
                        padding: '5px 10px',
                        borderRadius: '20px'
                      }}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '23px',
                    color: '#493b45',
                    overflowWrap: 'anywhere',
                    marginBottom: '12px'
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: '#756772',
                    lineHeight: '1.7',
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                    flex: 1,
                    marginBottom: '22px'
                  }}
                >
                  {item.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    gap: '10px',
                    borderTop: '1px solid rgba(140, 105, 125, 0.15)',
                    paddingTop: '15px'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleEditClick(item)}
                    style={{
                      flex: 1,
                      border: '1px solid #d9bac8',
                      background: 'rgba(255,255,255,0.65)',
                      color: '#76516a',
                      borderRadius: '10px',
                      padding: '9px',
                      fontWeight: '600'
                    }}
                  >
                    ✎ Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    style={{
                      flex: 1,
                      border: '1px solid #e6c5c8',
                      background: 'rgba(255,255,255,0.65)',
                      color: '#a25360',
                      borderRadius: '10px',
                      padding: '9px',
                      fontWeight: '600'
                    }}
                  >
                    ♡ Delete
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          style={{
            backgroundColor: 'rgba(73, 59, 69, 0.4)',
            backdropFilter: 'blur(4px)',
            overflowY: 'auto'
          }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div
              className="modal-content"
              style={{
                background: '#fffaf7',
                border: '1px solid #eadfe3',
                borderRadius: '22px',
                overflow: 'hidden'
              }}
            >
              <form onSubmit={handleUpdate}>
                <div
                  className="modal-header"
                  style={{
                    borderBottom: '1px solid #eadfe3',
                    padding: '22px 24px'
                  }}
                >
                  <h2
                    className="modal-title"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: '26px',
                      color: '#65465a'
                    }}
                  >
                    Edit your note ✿
                  </h2>

                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setShowModal(false)}
                  />
                </div>

                <div className="modal-body" style={{ padding: '24px' }}>
                  <label htmlFor="edit-title" className="form-label">
                    Title
                  </label>
                  <input
                    id="edit-title"
                    className="form-control mb-3"
                    name="title"
                    value={currentNote.title}
                    onChange={handleChange}
                    minLength={3}
                    required
                    style={{
                      background: '#fdf6f5',
                      border: '1px solid #eadfe3',
                      borderRadius: '11px',
                      padding: '11px'
                    }}
                  />

                  <label htmlFor="edit-description" className="form-label">
                    Description
                  </label>
                  <textarea
                    id="edit-description"
                    className="form-control mb-3"
                    name="description"
                    rows="4"
                    value={currentNote.description}
                    onChange={handleChange}
                    minLength={5}
                    required
                    style={{
                      background: '#fdf6f5',
                      border: '1px solid #eadfe3',
                      borderRadius: '11px',
                      padding: '11px'
                    }}
                  />

                  <label htmlFor="edit-tag" className="form-label">
                    Category
                  </label>
                  <input
                    id="edit-tag"
                    className="form-control"
                    name="tag"
                    value={currentNote.tag}
                    onChange={handleChange}
                    style={{
                      background: '#fdf6f5',
                      border: '1px solid #eadfe3',
                      borderRadius: '11px',
                      padding: '11px'
                    }}
                  />
                </div>

                <div
                  className="modal-footer"
                  style={{ borderTop: '1px solid #eadfe3', padding: '16px 24px' }}
                >
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    style={{
                      border: '1px solid #d9bac8',
                      color: '#76516a',
                      background: 'white',
                      borderRadius: '10px',
                      padding: '10px 16px'
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    style={{
                      border: 'none',
                      color: '#65465a',
                      background: '#e9d4df',
                      borderRadius: '10px',
                      padding: '10px 16px',
                      fontWeight: '600'
                    }}
                  >
                    {saving ? 'Saving...' : 'Save changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
