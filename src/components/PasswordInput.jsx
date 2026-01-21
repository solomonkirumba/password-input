// PasswordInput component

function PasswordInput() {

  // Runs every time the user types in the input
  function handleChange() {
    console.log("Entering password...")
  }

  return (
    <input
      type="password"
      onChange={handleChange}
    />
  )
}

export default PasswordInput
