function Login({
  emailInput,
  passwordInput,
  username,
  handleEmail,
  handlePassword,
  handleSubmit,
  handleUsername,
}) {
  return (
    <>
      <div className="bg-gray-800 flex flex-col items-center min-h-screen">
        <h1 className="text-white text-center font-bold text-4xl   max-w-full">
          {" "}
          Hellow Tailwind CSS world
        </h1>
        <div className="bg-gray-700 rounded-lg p-8 shawdow-2xl max-w-sm w-full my-auto">
          <h2 className="text-center text-3xl mb-6 font-semibold text-white">
            Login
          </h2>
          <form className="" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block font-medium text-gray-300 mb-2">
                Username
              </label>
              <input
                className="w-full px-3 py-2 bg-gray-500 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500 "
                type="text"
                placeholder="Enter username"
                name="username"
                value={username}
                id=""
                onChange={handleUsername}
              />
            </div>
            <div className="mb-4">
              <label className="block font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                className="w-full px-3 py-2 bg-gray-500 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500 "
                type="email"
                placeholder="Enter Email"
                name="emailInput"
                value={emailInput}
                id=""
                onChange={handleEmail}
              />
            </div>
            <div className="mb-6">
              <label className="block  font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                className="w-full px-3 py-2 bg-gray-600 border-gray-300 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="password"
                placeholder="Enter password"
                name="passwordInput"
                value={passwordInput}
                id=""
                onChange={handlePassword}
              />
            </div>
            <button
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md shadow-2xl hover:bg-blue-800"
              type="submit"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
