import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";


type FormGroup = {
    id: string;
    name: string;
    code: string;
    description: string;
    formsCount: number;
    createdAt: string;
};

type FormItem = {
    id: string;
    name: string;
    code: string;
    description: string;
    groupId: string | null;
};
const initialGroups: FormGroup[] = [
    {
        id: crypto.randomUUID(),
        name: "Анкеты клиента",
        code: "client-questionnaires",
        description: "Группа для клиентских анкет",
        formsCount: 2,
        createdAt: "2026-03-20",
    },
    {
        id: crypto.randomUUID(),
        name: "Страховые формы",
        code: "insurance-forms",
        description: "Формы для страховых продуктов",
        formsCount: 1,
        createdAt: "2026-03-21",
    },
];

const initialForms: FormItem[] = [
    {
        id: crypto.randomUUID(),
        name: "Анкета физ. лица",
        code: "person-form",
        description: "Основная анкета физического лица",
        groupId: null,
    },
    {
        id: crypto.randomUUID(),
        name: "ОСАГО калькулятор",
        code: "osago-form",
        description: "Форма расчета ОСАГО",
        groupId: null,
    },
    {
        id: crypto.randomUUID(),
        name: "Анкета юр. лица",
        code: "company-form",
        description: "Основная анкета компании",
        groupId: null,
    },
];

function formatDate(value: string) {
    return new Date(value).toLocaleDateString("ru-RU");
}



export default function Index() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<"forms" | "groups">("forms");

    const [groups, setGroups] = useState<FormGroup[]>(initialGroups);
    const [forms, setForms] = useState<FormItem[]>(() => {
        const mapped = [...initialForms];
        if (initialGroups[0]) mapped[0].groupId = initialGroups[0].id;
        if (initialGroups[1]) mapped[1].groupId = initialGroups[1].id;
        if (initialGroups[0]) mapped[2].groupId = initialGroups[0].id;
        return mapped;
    });

    const [formSearch, setFormSearch] = useState("");
    const [groupSearch, setGroupSearch] = useState("");

    const groupMap = useMemo(() => {
        return new Map(groups.map((group) => [group.id, group]));
    }, [groups]);

    const formsWithCounts = useMemo(() => {
        const counts = new Map<string, number>();

        for (const form of forms) {
            if (!form.groupId) continue;
            counts.set(form.groupId, (counts.get(form.groupId) ?? 0) + 1);
        }

        return groups.map((group) => ({
            ...group,
            formsCount: counts.get(group.id) ?? 0,
        }));
    }, [forms, groups]);

    const filteredForms = useMemo(() => {
        const q = formSearch.trim().toLowerCase();

        if (!q) return forms;

        return forms.filter((item) => {
            const groupName = item.groupId ? groupMap.get(item.groupId)?.name ?? "" : "";
            return (
                item.name.toLowerCase().includes(q) ||
                item.code.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                groupName.toLowerCase().includes(q)
            );
        });
    }, [forms, formSearch, groupMap]);

    const filteredGroups = useMemo(() => {
        const q = groupSearch.trim().toLowerCase();

        if (!q) return formsWithCounts;

        return formsWithCounts.filter((item) => {
            return (
                item.name.toLowerCase().includes(q) ||
                item.code.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q)
            );
        });
    }, [formsWithCounts, groupSearch]);


    function handleDeleteForm(id: string) {
        setForms((prev) => prev.filter((item) => item.id !== id));
    }

    function handleDeleteGroup(id: string) {
        setGroups((prev) => prev.filter((item) => item.id !== id));
        setForms((prev) =>
            prev.map((item) =>
                item.groupId === id
                    ? {
                        ...item,
                        groupId: null,
                    }
                    : item,
            ),
        );
    }

    return (
        <div className="content-wrapper">
            <section className="content-header">
                <div className="container-fluid">
                    <div className="row mb-2">
                        <div className="col-sm-6">
                            <h1>Формы</h1>
                        </div>
                        <div className="col-sm-6">
                            <ol className="breadcrumb float-sm-end">
                                <li className="breadcrumb-item">
                                    <a href="#">Главная</a>
                                </li>
                                <li className="breadcrumb-item active">Формы</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            <section className="content">
                <div className="container-fluid">
                    <div className="card card-primary card-outline">
                        <div className="card-header d-flex flex-wrap align-items-center gap-2">
                            <h3 className="card-title mb-0">Управление формами</h3>

                            <div className="ms-auto d-flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    className={`btn ${activeTab === "forms" ? "btn-primary" : "btn-outline-primary"}`}
                                    onClick={() => setActiveTab("forms")}
                                >
                                    <i className="fas fa-table me-2" />
                                    Формы
                                </button>

                                <button
                                    type="button"
                                    className={`btn ${activeTab === "groups" ? "btn-primary" : "btn-outline-primary"}`}
                                    onClick={() => setActiveTab("groups")}
                                >
                                    <i className="fas fa-layer-group me-2" />
                                    Группы форм
                                </button>
                            </div>
                        </div>

                        {activeTab === "forms" && (
                            <>
                                <div className="card-header border-0">
                                    <div className="row g-2 align-items-center">
                                        <div className="col-md-6">
                                            <div className="input-group">
                                                <span className="input-group-text">
                                                    <i className="fas fa-search" />
                                                </span>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Поиск по формам..."
                                                    value={formSearch}
                                                    onChange={(e) => setFormSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-6 d-flex justify-content-md-end">
                                            <button
                                                type="button"
                                                className="btn btn-success"
                                                onClick={() => navigate("/programs/create")}
                                            >
                                                <i className="fas fa-plus me-2" />
                                                Создать форму
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-body table-responsive p-0">
                                    <table className="table table-hover align-middle text-nowrap">
                                        <thead>
                                        <tr>
                                            <th>Название</th>
                                            <th>Код</th>
                                            <th>Группа</th>
                                            <th className="text-end">Действия</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {filteredForms.length === 0 && (
                                            <tr>
                                                <td colSpan={7} className="text-center text-muted py-4">
                                                    Формы не найдены
                                                </td>
                                            </tr>
                                        )}

                                        {filteredForms.map((item) => (
                                            <tr key={item.id}>
                                                <td>
                                                    <div className="fw-semibold">{item.name}</div>
                                                    {item.description && (
                                                        <div className="text-muted small">{item.description}</div>
                                                    )}
                                                </td>
                                                <td>{item.code}</td>
                                                <td>
                                                    {item.groupId ? groupMap.get(item.groupId)?.name ?? "—" : "—"}
                                                </td>
                                                <td className="text-end">
                                                    <div className="btn-group">
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-primary"
                                                        >
                                                            <i className="fas fa-eye" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-warning"
                                                            onClick={() => console.log(item)}
                                                        >
                                                            <i className="fas fa-pen" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => handleDeleteForm(item.id)}
                                                        >
                                                            <i className="fas fa-trash" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )}

                        {activeTab === "groups" && (
                            <>
                                <div className="card-header border-0">
                                    <div className="row g-2 align-items-center">
                                        <div className="col-md-6">
                                            <div className="input-group">
                                                <span className="input-group-text">
                                                    <i className="fas fa-search" />
                                                </span>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Поиск по группам..."
                                                    value={groupSearch}
                                                    onChange={(e) => setGroupSearch(e.target.value)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-6 d-flex justify-content-md-end">
                                            <button
                                                type="button"
                                                className="btn btn-success"
                                                onClick={() => navigate("/programs/create")}
                                            >
                                                <i className="fas fa-plus me-2" />
                                                Создать группу
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-body table-responsive p-0">
                                    <table className="table table-hover align-middle text-nowrap">
                                        <thead>
                                        <tr>
                                            <th>Название</th>
                                            <th>Код</th>
                                            <th>Форм</th>
                                            <th>Создана</th>
                                            <th className="text-end">Действия</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {filteredGroups.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="text-center text-muted py-4">
                                                    Группы не найдены
                                                </td>
                                            </tr>
                                        )}

                                        {filteredGroups.map((item) => (
                                            <tr key={item.id}>
                                                <td>
                                                    <div className="fw-semibold">{item.name}</div>
                                                    {item.description && (
                                                        <div className="text-muted small">{item.description}</div>
                                                    )}
                                                </td>
                                                <td>{item.code}</td>
                                                <td>{item.formsCount}</td>
                                                <td>{formatDate(item.createdAt)}</td>
                                                <td className="text-end">
                                                    <div className="btn-group">
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-warning"
                                                            onClick={() => console.log(item)}
                                                        >
                                                            <i className="fas fa-pen" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => handleDeleteGroup(item.id)}
                                                        >
                                                            <i className="fas fa-trash" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}