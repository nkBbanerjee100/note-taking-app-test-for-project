/**
 * NoteItem Component - Individual note item in list
 * Uses: NoteManager, EventSystem, Logger
 */

import React from 'react';
import { appLogger } from '../modules/logger.js';
import { noteManager } from '../modules/noteManager.js';
import './NoteItem.css';



function NoteItem({ note, isSelected, onSelect }) {




  const formatDate = (iso) => {

    const d = new Date(iso);

    return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

  };






  const truncate = (text, max = 80) => (text?.length > max ? `${text.substring(0, max)}...` : text);



  const handleDelete = (e) => {

    e.stopPropagation();


    if (window.confirm(`Delete note "${note.title}"?`)) {

      noteManager.deleteNote(note.id);

      appLogger.info(`NoteItem: Deleted note ${note.id}`);

    }

  };



  return (





    <div className={`note-item ${isSelected ? 'selected' : ''}`} onClick={onSelect}>

      <div className="note-item-header">

        <h3 className="note-item-title">{note.title}</h3>






        <button className="delete-btn" onClick={handleDelete} title="Delete note">

          ✕

        </button>

      </div>




      <p className="note-item-content">{truncate(note.content)}</p>

      <div className="note-item-footer">

        <span className="note-item-date">{formatDate(note.updatedAt)}</span>


        {note.tags?.length > 0 && (

          <div className="note-item-tags">



            {note.tags.map((t) => (

              <span key={t} className="tag">{t}</span>

            ))}

          </div>

        )}
