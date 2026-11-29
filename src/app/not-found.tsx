export default function NotFound() {
  return <main style={{ maxWidth: 540, margin: '15vh auto', padding: 24 }}>
    <h1>Song not found</h1>
    <p>That song link may be incorrect or the song is no longer available.</p>
    <a href="/">Return to the song library</a>
  </main>;
}
