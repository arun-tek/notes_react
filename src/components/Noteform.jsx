import React from 'react'

const Noteform = ({ title, description, setTitle, setDescription, handleSubmit, formTitle, buttonTitle }) => {
  return (
    <form onSubmit={handleSubmit} className="fade-in-up">
      <h2 className="mb-8 text-center">{formTitle}</h2>

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input 
          id="title"
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title..."
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter note description..."
          required
        />
      </div>

      <button type="submit" className="btn btn-primary w-full">
        {buttonTitle}
      </button>
    </form>
  )
}

export default Noteform
