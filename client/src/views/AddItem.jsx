import { useState } from 'react';
import { useNavigate } from 'react-router';
import { createItem } from '../api.ts';

export default function AddItem({ onAddItem }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [artist, setArtist] = useState('');
  const [genre, setGenre] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [submitError, setSubmitError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const newItem = {
      name: name.trim(),
      artist: artist.trim(),
      genre: genre.trim(),
      category: category.trim(),
      images: [image.trim()],
      description: description.trim(),
    };

    setSubmitError('');
    try {
      const createdItem = await createItem(newItem);
      onAddItem((currentItems) => [...currentItems, createdItem]);
      navigate('/');
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Unable to add the item.',
      );
    }
  }

  return (
    <main className="page-shell">
      <form className="add-item-form" onSubmit={handleSubmit}>
        <h2>Add Music to the Collection</h2>

        <label htmlFor="item-name">Song / Album Name</label>
        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="item-artist">Artist</label>
        <input
          id="item-artist"
          type="text"
          value={artist}
          onChange={(event) => setArtist(event.target.value)}
          required
        />

        <label htmlFor="item-genre">Genre</label>
        <input
          id="item-genre"
          type="text"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          required
        />

        <label htmlFor="item-category">Category</label>
        <input
          id="item-category"
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          required
        />

        <label htmlFor="item-image">Image path or URL</label>
        <input
          id="item-image"
          type="text"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="/images/example.jpg"
          required
        />

        <label htmlFor="item-description">Description</label>
        <textarea
          id="item-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows="5"
          required
        />

        <button type="submit">Add Music</button>
        {submitError && <p role="alert">{submitError}</p>}
      </form>
    </main>
  );
}
