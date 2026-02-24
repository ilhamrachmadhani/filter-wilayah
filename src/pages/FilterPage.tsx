import { useState } from 'react'
import { useLoaderData, useSearchParams } from 'react-router-dom'

type District = { id: string; name: string }
type Regency = { id: string; name: string; districts: District[] }
type Province = { id: string; name: string; regencies: Regency[] }
type RegionData = { provinces: Province[] }

export async function loader(): Promise<RegionData> {
    const res = await fetch('/data/indonesia_regions.json')
    if (!res.ok) throw new Error('gagal fetch data')
    return res.json()
}

// ikon-ikon svg

function IkonGedung() {
    return (
        <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21V9h6v12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IkonKota() {
    return (
        <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 21h18M9 21V7l-6 3v11M15 21V7l6 3v11M9 12h6M9 16h6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IkonPin() {
    return (
        <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="10" r="3" />
            <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IkonPanah() {
    return (
        <svg className="w-4 h-4 text-slate-300 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IkonReset() {
    return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IkonFilter() {
    return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M7 12h10M11 18h2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IkonTutup() {
    return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

// wrapper select

type SelectProps = {
    label: string
    name: string
    icon: React.ReactNode
    options: { id: string; name: string }[]
    value: string
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
    disabled: boolean
    placeholder: string
}

function FilterSelect({ label, name, icon, options, value, onChange, disabled, placeholder }: SelectProps) {
    return (
        <div className="mb-5">
            <label className="block text-[10px] font-semibold tracking-widest uppercase text-slate-500 mb-2">
                {label}
            </label>
            <div className={`relative ${disabled ? 'opacity-40' : ''}`}>
                <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    className={`w-full pl-9 pr-8 py-2.5 rounded-xl border text-sm font-medium text-slate-700 bg-white border-slate-200 appearance-none outline-none transition-all duration-200 ${disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:border-indigo-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
                        }`}
                >
                    <option value="">{placeholder}</option>
                    {options.map(opt => (
                        <option key={opt.id} value={opt.id}>{opt.name}</option>
                    ))}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </div>
        </div>
    )
}

function Breadcrumb({ province, regency, district }: { province: Province | null; regency: Regency | null; district: District | null }) {
    const items = [
        { label: 'Indonesia', active: false },
        ...(province ? [{ label: province.name, active: !regency }] : []),
        ...(regency ? [{ label: regency.name, active: !district }] : []),
        ...(district ? [{ label: district.name, active: true }] : []),
    ]

    return (
        <nav className="breadcrumb flex items-center gap-1.5 flex-wrap px-4 sm:px-8 py-3 border-b border-slate-100 bg-white">
            {items.map((item, i) => (
                <span key={i} className="flex items-center gap-1.5">
                    {i > 0 && (
                        <svg className="w-3 h-3 text-slate-300 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    )}
                    <span className={`text-xs sm:text-sm font-medium whitespace-nowrap ${item.active ? 'text-indigo-600 font-semibold' : 'text-slate-500'}`}>
                        {item.label}
                    </span>
                </span>
            ))}
        </nav>
    )
}

export default function FilterPage() {
    const { provinces } = useLoaderData() as RegionData
    const [params, setParams] = useSearchParams()
    const [drawerOpen, setDrawerOpen] = useState(false)

    const provId = params.get('province') ?? ''
    const regId = params.get('regency') ?? ''
    const disId = params.get('district') ?? ''

    const prov = provinces.find(p => p.id === provId) ?? null
    const regs = prov?.regencies ?? []
    const reg = regs.find(r => r.id === regId) ?? null
    const diss = reg?.districts ?? []
    const dis = diss.find(d => d.id === disId) ?? null

    const onProv = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const v = e.target.value
        setParams(v ? { province: v } : {})
    }

    const onReg = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const v = e.target.value
        setParams(v ? { province: provId, regency: v } : { province: provId })
    }

    const onDis = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const v = e.target.value
        setParams(v ? { province: provId, regency: regId, district: v } : { province: provId, regency: regId })
    }

    const reset = () => {
        setParams({})
        setDrawerOpen(false)
    }

    const activeFilters = [provId, regId, disId].filter(Boolean).length

    const sidebar = (
        <>
            <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-6">Filter Wilayah</p>

            <FilterSelect label="Provinsi" name="province" icon={<IkonGedung />}
                options={provinces} value={provId} onChange={onProv}
                disabled={false} placeholder="Pilih Provinsi" />

            <FilterSelect label="Kota/Kabupaten" name="regency" icon={<IkonKota />}
                options={regs} value={regId} onChange={onReg}
                disabled={!prov} placeholder={prov ? 'Pilih Kota/Kabupaten' : '— Pilih Provinsi dulu —'} />

            <FilterSelect label="Kecamatan" name="district" icon={<IkonPin />}
                options={diss} value={disId} onChange={onDis}
                disabled={!reg} placeholder={reg ? 'Pilih Kecamatan' : '— Pilih Kota/Kab. dulu —'} />

            <div className="mt-auto pt-6">
                <button onClick={reset} className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border-2 border-slate-200 text-sm font-semibold text-slate-500 hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-all duration-200 group">
                    <span className="group-hover:rotate-180 transition-transform duration-300"><IkonReset /></span>
                    Reset
                </button>
            </div>
        </>
    )

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            {/* header */}
            <header className="h-14 bg-white border-b border-slate-100 flex items-center px-4 sm:px-6 gap-3 shadow-sm z-20">
                <div className="flex items-center gap-3 flex-1">
                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center shadow-md shrink-0 stroke-black">
                        <svg
                            className="w-4 h-4 text-white"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="black"
                            strokeWidth="2"
                        >
                            <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" />
                            <circle cx="12" cy="9" r="2.5" fill="black" stroke="none" />
                        </svg>
                    </div>
                    <span className="font-bold text-slate-800 text-sm sm:text-base tracking-tight">Filter Wilayah</span>
                </div>

                {/* tombol filter di mobile */}
                <button
                    onClick={() => setDrawerOpen(v => !v)}
                    className="lg:hidden relative flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all"
                >
                    {drawerOpen ? <IkonTutup /> : <IkonFilter />}
                    <span className="hidden sm:inline">Filter</span>
                    {activeFilters > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center">
                            {activeFilters}
                        </span>
                    )}
                </button>
            </header>

            <Breadcrumb province={prov} regency={reg} district={dis} />

            <div className="flex flex-1 relative overflow-hidden">
                {/* overlay */}
                {drawerOpen && (
                    <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setDrawerOpen(false)} />
                )}

                {/* sidebar desktop static, di mobile drawer */}
                <aside className={`flex flex-col p-6 bg-white border-r border-slate-100 shadow-sm w-72 shrink-0 fixed top-0 left-0 h-full z-40 pt-20 transition-transform duration-300 ease-in-out ${drawerOpen ? 'translate-x-0' : '-translate-x-full'} lg:w-64 lg:relative lg:h-auto lg:translate-x-0 lg:z-auto lg:pt-6 lg:static`}>
                    {sidebar}
                </aside>

                <main className="flex-1 flex flex-col overflow-y-auto">
                    {!prov ? (
                        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-8 sm:p-12">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shadow-inner mb-2">
                                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 9m0 8V9m0 0L9 7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h2 className="text-lg sm:text-xl font-bold text-slate-700">Pilih Wilayah</h2>
                            <p className="text-sm text-slate-400 max-w-xs">Gunakan filter untuk menampilkan detail wilayah Indonesia.</p>
                            <button onClick={() => setDrawerOpen(true)} className="lg:hidden mt-2 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors">
                                <IkonFilter />
                                Buka Filter
                            </button>
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center gap-0 p-8 sm:p-12">
                            <div className="text-center">
                                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-indigo-400 mb-2 sm:mb-3">Provinsi</p>
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">{prov.name}</h1>
                            </div>

                            {reg && (
                                <>
                                    <div className="my-6 sm:my-8"><IkonPanah /></div>
                                    <div className="text-center">
                                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-indigo-400 mb-2 sm:mb-3">Kota / Kabupaten</p>
                                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">{reg.name}</h2>
                                    </div>
                                </>
                            )}

                            {dis && (
                                <>
                                    <div className="my-6 sm:my-8"><IkonPanah /></div>
                                    <div className="text-center">
                                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-indigo-400 mb-2 sm:mb-3">Kecamatan</p>
                                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">{dis.name}</h2>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}
