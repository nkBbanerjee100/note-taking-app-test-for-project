




import React, { useState, useCallback } from 'react';

import { appLogger } from './modules/logger.js';

import AppHeader from './components/AppHeader.jsx';

function App() {
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [viewMode, setViewMode] = useState('notes');

  const handleSelectNote = useCallback((noteId) => {
    setSelectedNoteId(noteId);
    appLogger.debug(`App: Selected note ${noteId}`);
  }, []);

  const handleNoteCreated = useCallback((noteId) => {
    setSelectedNoteId(noteId);
    appLogger.debug(`App: New note created ${noteId}`);
  }, []);

  const switchView = useCallback((mode) => {
    setViewMode(mode);
    appLogger.info(`App view switched to ${mode}`);

  }, []);



  const renderContent = () => {

    if (viewMode === 'notes') {

      return (

        <div className="app-content">

          <div className="sidebar">

            <NoteList onSelectNote={handleSelectNote} selectedNoteId={selectedNoteId} />

          </div>

          <div className="main-content">

            <NoteEditor selectedNoteId={selectedNoteId} onNoteCreated={handleNoteCreated} />

          </div>

        </div>

      );

    }

    return <div className="crud-container"><CRUDDemo /></div>;

  };



  return (

    <AuthProvider>

      <div className="app-container">

        <AuthBar />

        <AppHeader />

        <ViewSwitcher viewMode={viewMode} onSwitch={switchView} />















        {renderContent()}

      </div>

    </AuthProvider>

  );
