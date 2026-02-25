import { useState } from "react";
import { Button } from "./Button";
import { cn } from "../utils/cn";

export default function Modal({ onClose }: { onClose: () => void }) {
    const [activeTab, setActiveTab] = useState("pemasukan");
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-10">
            <article className="border-2 border-black bg-white shadow-[4px_4px_0_0,8px_8px_0_0]">
                <div className="bg-yellow-300 p-3">
                    <div className="flex items-center justify-between">
                        <strong className="text-xs/none font-bold uppercase">Tambah Transaksi</strong>
                        <div className="flex gap-1 cursor-pointer" onClick={onClose}>
                            <div className="size-3 border-2 border-black bg-white"></div>
                            <div className="size-3 border-2 border-black bg-white"></div>
                        </div>
                    </div>
                </div>

                <div className="border-t-2 border-black p-4 sm:p-6">
                    <h3 className="text-lg font-semibold text-black">Tambah Transaksi</h3>

                    <div className="my-4">
                        <div role="tablist" className="-mb-0.5 flex">
                            <button role="tab" aria-selected={activeTab === "pemasukan"} className={cn("border-2 border-transparent px-6 py-2 font-semibold focus:ring-2 focus:outline-0 cursor-pointer", activeTab === "pemasukan" && "bg-yellow-300")} onClick={() => setActiveTab("pemasukan")}>
                                Pemasukan
                            </button>

                            <button role="tab" aria-selected={activeTab === "pengeluaran"} className={cn("border-2 border-transparent px-6 py-2 font-semibold focus:ring-2 focus:outline-0 cursor-pointer", activeTab === "pengeluaran" && "bg-yellow-300")} onClick={() => setActiveTab("pengeluaran")}>
                                Pengeluaran
                            </button>
                        </div>
                    </div>

                    <div role="tabpanel" className="border-2 border-black p-4 shadow-[4px_4px_0_0]">
                        {activeTab === "pemasukan" && (
                            <form action="">
                                <input type="hidden" name="jenis" value={activeTab} />
                                <label htmlFor="tanggal">
                                    <span className="text-sm font-semibold"> Tanggal </span>
                                    <input type="text" id="tanggal" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <label htmlFor="kategori">
                                    <span className="text-sm font-semibold"> Kategori </span>
                                    <input type="text" id="kategori" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <label htmlFor="jumlah">
                                    <span className="text-sm font-semibold"> Jumlah </span>
                                    <input type="text" id="jumlah" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <label htmlFor="keterangan">
                                    <span className="text-sm font-semibold"> Keterangan </span>
                                    <input type="text" id="keterangan" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <Button type="submit" className="mt-6 cursor-pointer">Simpan</Button>
                            </form>
                        )}
                        {activeTab === "pengeluaran" && (
                            <form action="">
                                <input type="hidden" name="jenis" value={activeTab} />
                                <label htmlFor="tanggal">
                                    <span className="text-sm font-semibold"> Tanggal </span>
                                    <input type="text" id="tanggal" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <label htmlFor="kategori">
                                    <span className="text-sm font-semibold"> Kategori </span>
                                    <input type="text" id="kategori" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <label htmlFor="jumlah">
                                    <span className="text-sm font-semibold"> Jumlah </span>
                                    <input type="text" id="jumlah" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <label htmlFor="keterangan">
                                    <span className="text-sm font-semibold"> Keterangan </span>
                                    <input type="text" id="keterangan" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                                </label>
                                <Button type="submit" className="mt-6 cursor-pointer">Simpan</Button>
                            </form>
                        )}
                    </div>

                </div>
            </article>
        </div>
    )
}