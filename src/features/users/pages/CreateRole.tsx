import React, { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { Select } from "../../billing/components/Select";

const accessKeys = ["Dashboard", "Leads", "Deals", "Renewals", "Calendar"];

interface RoleRow {
  id: number;
  name: string;
  fullAccess: boolean;
  access: Record<string, boolean>;
}

const initialRows: RoleRow[] = [
  {
    id: 1,
    name: "General Manager",
    fullAccess: true,
    access: {
      Dashboard: true,
      Leads: true,
      Deals: true,
      Renewals: true,
      Calendar: true,
    },
  },
  {
    id: 2,
    name: "Operations Manager",
    fullAccess: true,
    access: {
      Dashboard: true,
      Leads: true,
      Deals: true,
      Renewals: true,
      Calendar: true,
    },
  },
  {
    id: 3,
    name: "Department Head",
    fullAccess: true,
    access: {
      Dashboard: true,
      Leads: true,
      Deals: true,
      Renewals: true,
      Calendar: true,
    },
  },
  {
    id: 4,
    name: "Underwriter",
    fullAccess: true,
    access: {
      Dashboard: true,
      Leads: true,
      Deals: true,
      Renewals: true,
      Calendar: true,
    },
  },
  {
    id: 5,
    name: "Sales Manager",
    fullAccess: false,
    access: {
      Dashboard: true,
      Leads: true,
      Deals: false,
      Renewals: false,
      Calendar: true,
    },
  },
  {
    id: 6,
    name: "Tele Callers",
    fullAccess: false,
    access: {
      Dashboard: false,
      Leads: true,
      Deals: false,
      Renewals: false,
      Calendar: false,
    },
  },
  {
    id: 7,
    name: "Sales Agents",
    fullAccess: false,
    access: {
      Dashboard: false,
      Leads: true,
      Deals: false,
      Renewals: false,
      Calendar: false,
    },
  },
  {
    id: 8,
    name: "Customers",
    fullAccess: false,
    access: {
      Dashboard: false,
      Leads: true,
      Deals: false,
      Renewals: false,
      Calendar: false,
    },
  },
];

const CreateRole = () => {
  const [roleRows, setRoleRows] = useState<RoleRow[]>(initialRows);
  const [category, setCategory] = useState("lead_management");

  const categories = useMemo(
    () => [
      { value: "lead_management", label: "Lead Management" },
      { value: "sales", label: "Sales" },
      { value: "operations", label: "Operations" },
    ],
    [],
  );

  const handleFullAccessChange = (rowId: number) => {
    setRoleRows((current) =>
      current.map((row) =>
        row.id === rowId
          ? {
              ...row,
              fullAccess: !row.fullAccess,
              access: Object.fromEntries(
                Object.entries(row.access).map(([key]) => [
                  key,
                  !row.fullAccess,
                ]),
              ) as Record<string, boolean>,
            }
          : row,
      ),
    );
  };

  const handleAccessToggle = (rowId: number, key: string) => {
    setRoleRows((current) =>
      current.map((row) =>
        row.id === rowId
          ? {
              ...row,
              fullAccess: false,
              access: {
                ...row.access,
                [key]: !row.access[key],
              },
            }
          : row,
      ),
    );
  };

  const handleRoleNameChange = (rowId: number, value: string) => {
    setRoleRows((current) =>
      current.map((row) => (row.id === rowId ? { ...row, name: value } : row)),
    );
  };

  const handleAddRoleRow = () => {
    setRoleRows((current) => [
      ...current,
      {
        id: Date.now(),
        name: "",
        fullAccess: false,
        access: {
          Dashboard: false,
          Leads: false,
          Deals: false,
          Renewals: false,
          Calendar: false,
        },
      },
    ]);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log({ category, roleRows });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FD] px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-3 text-sm text-slate-500">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            <span>Home</span>
            <span>›</span>
            <span>Lead Management</span>
            <span>›</span>
            <span>Lead No: 175934</span>
            <span>›</span>
            <span className="text-slate-700">Add User</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between border-b border-slate-200 bg-[#FBFBFF] px-6 py-5">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">
                Create Role
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Create a new role for your business
              </p>
            </div>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-50"
            >
              <X size={18} />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 px-6 py-6 sm:px-8 sm:py-8"
          >
            <div className="grid gap-4 sm:grid-cols-[240px_minmax(0,1fr)] sm:items-end">
              <div className="space-y-2">
                <label
                  htmlFor="category"
                  className="text-sm font-medium text-slate-700"
                >
                  Select Category
                </label>
                <Select
                  id="category"
                  options={categories}
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="rounded-2xl"
                />
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50">
              <div className="grid items-center gap-4 border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 sm:grid-cols-[1.8fr_0.9fr_2.5fr]">
                <span>Role Name</span>
                <span className="flex items-center gap-2">Full Access</span>
                <div className="flex flex-wrap items-center gap-3">
                  {accessKeys.map((key) => (
                    <span
                      key={key}
                      className="min-w-[84px] text-center text-[13px] font-semibold uppercase text-slate-500"
                    >
                      {key}
                    </span>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-slate-200">
                {roleRows.map((row) => (
                  <div
                    key={row.id}
                    className="grid items-center gap-4 px-4 py-4 sm:grid-cols-[1.8fr_0.9fr_2.5fr]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F5FF] text-[#584FF7]">
                        <Plus size={16} />
                      </div>
                      <input
                        type="text"
                        value={row.name}
                        onChange={(event) =>
                          handleRoleNameChange(row.id, event.target.value)
                        }
                        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#6C66D2] focus:ring-2 focus:ring-[#6C66D2]/20"
                        placeholder="Role name"
                      />
                    </div>

                    <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                      <input
                        type="checkbox"
                        checked={row.fullAccess}
                        onChange={() => handleFullAccessChange(row.id)}
                        className="h-4 w-4 rounded border-slate-300 accent-[#6C66D2] focus:ring-[#6C66D2]"
                      />
                      <span>Full</span>
                    </label>

                    <div className="flex flex-wrap items-center gap-3">
                      {accessKeys.map((key) => (
                        <label
                          key={key}
                          className="inline-flex items-center gap-2 text-sm text-slate-600"
                        >
                          <input
                            type="checkbox"
                            checked={row.access[key]}
                            disabled={row.fullAccess}
                            onChange={() => handleAccessToggle(row.id, key)}
                            className="h-4 w-4 rounded border-slate-300 accent-[#6C66D2] disabled:cursor-not-allowed disabled:opacity-50"
                          />
                          <span className="min-w-[40px] text-[13px]">
                            &nbsp;
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-white/80 px-4 py-4">
              <button
                type="button"
                onClick={handleAddRoleRow}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#584FF7] transition hover:text-[#443fbd]"
              >
                <Plus size={16} />
                <span>Add New Roll</span>
              </button>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-2xl bg-[#584FF7] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4846c0]"
              >
                Submit
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateRole;
