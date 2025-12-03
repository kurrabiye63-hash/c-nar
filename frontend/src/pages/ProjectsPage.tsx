import { useState } from 'react'
import { Calendar, Search, Filter } from 'lucide-react'
import { mockBookings, mockInventory } from '../services/mockData'

export default function ProjectsPage() {
    const [searchTerm, setSearchTerm] = useState('')

    const bookingsWithDetails = mockBookings.map(booking => {
        const item = mockInventory.find(i => i.id === booking.inventoryItemId)
        return {
            ...booking,
            item
        }
    }).filter(b =>
        b.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.item?.code.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Rezervasyonlar & Projeler</h1>
                    <p className="text-gray-600 mt-1">Aktif kampanyalar ve rezervasyon takvimi</p>
                </div>
                <button className="btn btn-primary">
                    + Yeni Rezervasyon
                </button>
            </div>

            {/* Filters */}
            <div className="card p-4">
                <div className="flex gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Müşteri veya envanter kodu ara..."
                            className="input pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-secondary flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Filtrele
                    </button>
                </div>
            </div>

            {/* Bookings List */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Müşteri / Kampanya</th>
                                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Envanter</th>
                                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Tarih Aralığı</th>
                                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Network</th>
                                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Durum</th>
                                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {bookingsWithDetails.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs mr-3">
                                                {booking.clientName.substring(0, 2)}
                                            </div>
                                            <div className="text-sm font-medium text-gray-900">{booking.clientName}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900 font-medium">{booking.item?.code}</div>
                                        <div className="text-xs text-gray-500">{booking.item?.type} - {booking.item?.district}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                            {booking.startDate} - {booking.endDate}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                            Network {booking.network}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`badge ${booking.status === 'CONFIRMED' ? 'badge-success' :
                                                booking.status === 'OPTION' ? 'badge-warning' :
                                                    'badge-danger'
                                            }`}>
                                            {booking.status === 'CONFIRMED' ? 'Kesin' :
                                                booking.status === 'OPTION' ? 'Opsiyonlu' :
                                                    'İptal'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button className="text-primary-600 hover:text-primary-900 mr-3">Düzenle</button>
                                        <button className="text-red-600 hover:text-red-900">İptal</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
