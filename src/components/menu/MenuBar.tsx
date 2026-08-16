import "../../index.css"
import MenuButton from "./MenuButton"


export default function MenuBar() {
  return (
    <div className={"fixed left-0 w-20 h-screen py-1 flex flex-col justify-center items-center"}>
        <MenuButton />
    </div>
  )
}
