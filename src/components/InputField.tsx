
interface Props {
    todo: string;
    setTodo: React.Dispatch<React.SetStateAction<string>>;
    handleAdd: () => void;
}
  
  const InputField: React.FC<Props> = ({todo, setTodo, handleAdd}) => {

  
  
    return (
      <div>
        <form onSubmit={handleAdd} className="relative w-full max-w-md">
          <input
            type="text"
            className="w-full bg-white border border-gray-400 rounded py-3 px-4 pr-16"
            placeholder="Enter a task"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button
            type="submit"
            className="absolute right-0 top-0 mt-1.5 py-2 px-4 bg-blue-500 mr-2 text-white rounded-full "
          >
            Add
          </button>
        </form>
      </div>
    );
  };
  
  export default InputField;
  