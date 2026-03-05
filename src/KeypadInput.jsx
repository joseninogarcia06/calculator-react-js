export default function KeypadInput({ styleName, children, inputFunc }){
    return (
        <>
            <button onClick={inputFunc} className={styleName}>{children}</button>
        </>
    )
}