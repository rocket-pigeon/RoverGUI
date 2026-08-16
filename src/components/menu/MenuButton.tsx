import Logo from '../../assets/camera.svg?react';


export default function MenuButton() {
    return (
        <button className="p-1 h-15 w-15 rounded-2xl bg-button text-background hover:bg-background hover:text-button transition duration-300 hover:cursor-pointer">
            <Logo className="" />
        </button>
    )
}
