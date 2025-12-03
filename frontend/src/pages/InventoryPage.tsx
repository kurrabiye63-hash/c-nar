import { useState } from 'react'
import { Search, Filter, MapPin } from 'lucide-react'
import { mockInventory, InventoryType } from '../services/mockData'

export default function InventoryPage() {
    const [searchTerm, setSearchTerm] = useState('')
    const [filterType, setFilterType] = useState<InventoryType | 'ALL'>('ALL')

    const filteredInventory = mockInventory.filter(item => {
        const matchesSearch =
            item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.neighborhood.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesFilter = filterType === 'ALL' || item.type === filterType

        return matchesSearch && matchesFilter
    })

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Envanter Yönetimi</h1>
                    <p className="text-gray-600 mt-1">Billboard, CLP, Megalight ve diğer reklam alanları</p>
                </div>
                <button className="btn btn-primary">
                    + Yeni Envanter Ekle
                </button>
            </div>

            {/* Filters */}
            <div className="card p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Kod, adres veya semt ara..."
                            className="input pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
                        <button
                            onClick={() => setFilterType('ALL')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterType === 'ALL' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            Tümü
                        </button>
                        <button
                            onClick={() => setFilterType('BB')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterType === 'BB' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                }`}
                        >
                            Billboard (BB)
                        </button>
                        <button
                            onClick={() => setFilterType('CLP')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterType === 'CLP' ? 'bg-purple-600 text-white' : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                                }`}
                        >
                            Raket (CLP)
                        </button>
                        <button
                            onClick={() => setFilterType('GB')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterType === 'GB' ? 'bg-orange-600 text-white' : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                                }`}
                        >
                            Giant Board (GB)
                        </button>
                        <button
                            onClick={() => setFilterType('MGL')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterType === 'MGL' ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100'
                                }`}
                        >
                            Megalight (MGL)
                        </button>
                    </div>
                </div>
            </div>

            {/* Inventory Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInventory.map((item) => (
                    <div key={item.id} className="card card-hover group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg
                  ${item.type === 'BB' ? 'bg-blue-100 text-blue-600' :
                                        item.type === 'CLP' ? 'bg-purple-100 text-purple-600' :
                                            item.type === 'GB' ? 'bg-orange-100 text-orange-600' :
                                                'bg-red-100 text-red-600'}
                `}>
                                    {item.type}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{item.code}</h3>
                                    <p className="text-xs text-gray-500">{item.district}</p>
                                </div>
                            </div>
                            <span className={`badge ${item.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'}`}>
                                {item.status === 'ACTIVE' ? 'Aktif' : 'Bakımda'}
                            </span>
                        </div>

                        <div className="space-y-2 mb-4">
                            <div className="flex items-start gap-2 text-sm text-gray-600">
                                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span className="line-clamp-2">{item.address}</span>
                            </div>
                            <p className="text-xs text-gray-500 pl-6">{item.neighborhood}</p>
                        </div>

                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                            <button className="text-sm font-medium text-primary-600 hover:text-primary-700">
                                Detaylar
                            </button>
                            <button className="text-sm font-medium text-gray-600 hover:text-gray-900">
                                Haritada Gör
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
