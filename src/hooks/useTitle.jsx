import { useEffect } from "react"

const useTitle = (title) => {
    useEffect(() => {
        document.title = `${title} || Bennys`;
    }, [title])
}

export default useTitle;