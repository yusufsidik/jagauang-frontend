import { useState } from "react";
import { Button } from "./Button";
import { cn } from "../utils/cn";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useCategories } from "../hooks/useCategories";

type TransactionType = "pemasukan" | "pengeluaran";

export default function Modal({ onClose }: { onClose: () => void }) {
    const [activeTab, setActiveTab] = useState<TransactionType>("pengeluaran");
    const { getCategoriesByType } = useCategories();

    const categories = getCategoriesByType(activeTab);

    const [form, setForm] = useState<{
        jenis: TransactionType;
        tanggal: string;
        kategori: string;
        jumlah: string;
        keterangan: string;
    }>({
        jenis: "pengeluaran",
        tanggal: new Date().toISOString().split("T")[0],
        kategori: "",
        jumlah: "",
        keterangan: "",
    });

    const handleFormChange = (e: React.FormEvent<HTMLFormElement>) => {
        const target = e.target as HTMLInputElement;
        setForm({
            ...form,
            [target.name]: target.value,
        });
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(form);
        setForm({
            jenis: "pengeluaran",
            tanggal: new Date().toISOString().split("T")[0],
            kategori: "",
            jumlah: "",
            keterangan: "",
        });
        e.currentTarget.reset();
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-10 max-w-md mx-auto">
            <article className="border-2 border-black bg-white shadow-[4px_4px_0_0]">
                <div className="bg-yellow-300 p-3">
                    <div className="flex items-center justify-end">
                        {/* <strong className="text-xs/none font-bold uppercase">Tambah Transaksi</strong> */}
                        <div className="flex gap-1 cursor-pointer border-2 border-black bg-white hover:bg-slate-200" onClick={onClose}>
                            <div className="size-8">
                                <XMarkIcon className="size-8" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t-2 border-black p-4 sm:p-6">
                    <h3 className="text-lg font-semibold text-black">Tambah Transaksi</h3>
                    <div className="my-4">
                        <div role="tablist" className="-mb-0.5 flex">
                            <button role="tab" aria-selected={activeTab === "pengeluaran"} className={cn("border-2 border-transparent px-6 py-2 font-semibold focus:ring-2 focus:outline-0 cursor-pointer", activeTab === "pengeluaran" && "bg-yellow-300")} onClick={() => setActiveTab("pengeluaran")}>
                                Pengeluaran
                            </button>

                            <button role="tab" aria-selected={activeTab === "pemasukan"} className={cn("border-2 border-transparent px-6 py-2 font-semibold focus:ring-2 focus:outline-0 cursor-pointer", activeTab === "pemasukan" && "bg-yellow-300")} onClick={() => setActiveTab("pemasukan")}>
                                Pemasukan
                            </button>
                        </div>
                    </div>

                    <div role="tabpanel" className="border-2 border-black p-4 shadow-[4px_4px_0_0]">
                        <form action="" onChange={handleFormChange} onSubmit={handleSubmit} name="form">
                            <input type="hidden" name="jenis" value={activeTab} />
                            <label htmlFor="tanggal">
                                <span className="text-sm font-semibold"> Tanggal </span>
                                <input type="date" id="tanggal" name="tanggal" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" value={form.tanggal} />
                            </label>
                            <label htmlFor="kategori">
                                <span className="text-sm font-semibold"> Kategori </span>
                                <select name="kategori" id="kategori" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" defaultValue={form.kategori}>
                                    <option value="">Pilih Kategori</option>
                                    {categories.map((category) => (
                                        <option key={category._id} value={category._id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label htmlFor="jumlah">
                                <span className="text-sm font-semibold"> Jumlah </span>
                                <input type="number" id="jumlah" name="jumlah" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                            </label>
                            <label htmlFor="keterangan">
                                <span className="text-sm font-semibold"> Keterangan </span>
                                <input type="text" id="keterangan" name="keterangan" className="mt-0.5 w-full border-2 border-black shadow-[4px_4px_0_0] focus:ring-2 focus:ring-yellow-300 sm:text-sm" />
                            </label>
                            <Button type="submit" className="mt-6 cursor-pointer">Simpan</Button>
                        </form>
                    </div>
                </div>
            </article>
        </div>
    )
}