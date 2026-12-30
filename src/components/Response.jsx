import Card from "./Card";

function Response({ email, onLogout, username }) {
  return (
    <div className="bg-gray-800 flex flex-col items-center min-h-screen">
      <div className="bg-gray-700 rounded-lg p-8 shadow-2xl max-w-sm w-full text-center">
        <h1 className="text-xl font-semibold text-white mb-4">
          Welcome to Wisen media
        </h1>
        <p className="text-gray-300 mb-6">
          Hello, <span className="font-semibold text-white">{username}</span>!
          <p>
            Thank you for your interect in <pan>Wisen Media </pan>. Your email
            is {email}!
          </p>
        </p>
        <button
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-800"
          onClick={onLogout}
        >
          Back to Login
        </button>
      </div>
      <Card />
    </div>
  );
}
export default Response;
