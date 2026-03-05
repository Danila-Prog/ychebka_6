import { useEffect, useState } from "react"
import picture from './picture.png'

const fetchData = async () => {
    const res = await fetch(`http://localhost:8080/tovar`)
    const data = await res.json()
    return data
}
const manufactor = {
    1: "ЮвелирКарат",
    2: "ЮвелирТорг"
}

const fio = localStorage.getItem("fio")

export const Manager = () => {
    const [tovars, setTovars] = useState([])
    const [search, setSearch] = useState("")
    const [filterManufactor, setFilterManufactor] = useState("")
    const [sort, setSort] = useState("ASK")

    useEffect(() => {
        fetchData().then(setTovars)
    }, [])


    const filteredTovars = tovars.filter((tovar) => {
        const lowerSearch = search?.toLowerCase() || '';
        const lowerChosenManufactor = filterManufactor && filterManufactor.toLowerCase();

        const tovarNameLower = tovar.name.toLowerCase();
        const tovarManufactorName = manufactor[tovar.idmanufactor]?.toLowerCase() || '';

        if (lowerChosenManufactor && !tovarManufactorName.includes(lowerChosenManufactor)) {
            return false;
        }

        if (search) {
            const matchName = tovarNameLower.includes(lowerSearch);
            const matchManufactor = tovarManufactorName.includes(lowerSearch);
            return matchName || matchManufactor;
        }

        return true;
    });

    const sortedFilteredTovars = filteredTovars.sort((a, b) => sort === "ASK" ? a.price - b.price : b.price - a.price)

    return (
        <div className="mx-auto w-1/3">
            <h1 className="mb-7">Менеджер: {fio}</h1>
            <h2>Выведено: {sortedFilteredTovars.length} из {tovars.length}</h2>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />

            <select value={filterManufactor} onChange={(e) => setFilterManufactor(e.target.value)}>
                <option value="">Выберите компанию</option>

                {Object.entries(manufactor).map(([key, val]) => (
                    <option key={key} value={val}>{val}</option>
                ))}
            </select>

            <button onClick={() => {
                setSort(prev => prev === "ASK" ? "DESK" : "ASK")
            }}>Сортировать цену</button>

            <ul className="flex flex-col gap-8 ">
                {sortedFilteredTovars.map((tovar) => (
                    <li key={tovar.idtovar} className="flex items-center justify-between px-4 py-2  border">
                        <div>
                            <img src={picture} alt="" className="w-[100px]" />
                        </div>
                        <div>
                            <span className="block">{tovar.name}</span>
                            <span className="block">{tovar.description}</span>
                            <span className="block">Производитель: {manufactor[tovar.idmanufactor]}</span>
                            <span className="block">Цена: {tovar.price}</span>
                        </div>
                        <div>
                            {tovar.count_warhouse}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}