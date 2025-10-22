// app/ServerData.tsx (серверный компонент)
export default async function ServerData() {
  // Пример получения данных с сервера (fetch)
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', { cache: 'force-cache' });
  const post = await res.json();

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}
