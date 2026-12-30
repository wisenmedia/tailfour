function Card() {
  return (
    <div className="flex h-screen items-center justify-between">
      <div className=" bg-gray-700 rounded-lg text-white p-8 shadow-lg dark:bg-indigo-950 dark:shadow-sm">
        <h2 className=" text-2xl font-semibold text-gray-400">Card Title</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          This is the main content of the card
        </p>
        <p className=" mt-2 text-gray-400 dark:text-gray-600">
          Subtext or additional information goes here.
        </p>
        <button
          className=" mt-4 rounded bg-indigo-500 px-4 py-2 font-semibold text-white hover:bg-indigo-600"
          onClick={""}
        >
          Button
        </button>
      </div>
    </div>
  );
}

export default Card;
