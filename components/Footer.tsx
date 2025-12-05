export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-8 text-center border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Creative Infra Projects. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
