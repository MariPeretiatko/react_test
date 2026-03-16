import './Button.css'

export default function Button({children, onClick}){
    // function handClick(){
    //     console.log('button clicked')
    // }
    // const handelMouseEnter = () => console.log('handelMouseEnter')
    // onMouseEnter={handelMouseEnter}
    return(

        <button className="button active" onClick={onClick} >{children}</button>
    )
}
