"use client";

import {
  createTreeController,
  Tree,
  TreeGroup,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
} from "@ui-sdk/react/tree";
import { Lock, LockOpen } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/card";
import { MedicineCard } from "@/components/dispensary/medicine-card";
import { SafeCard } from "@/components/dispensary/safe-card";
import { PageHeading } from "@/components/page-heading";
import { useShift } from "@/components/shift-provider";
import { findMedicine, medicines, shelves } from "@/lib/hospital/medicines";
import { isLocked } from "@/lib/hospital/shift";

const shelfTree = createTreeController();

const treeItems = shelves.map((shelf) => ({
  value: shelf.id,
  label: shelf.name,
  locked: shelf.locked,
  children: medicines
    .filter((medicine) => medicine.shelf === shelf.id)
    .map((medicine) => ({ value: medicine.id, label: medicine.name })),
}));

export function DispensaryScreen() {
  const { shift } = useShift();
  const [selected, setSelected] = useState<string | null>("wolfsbane");
  const medicine = findMedicine(selected);
  const shelf = shelves.find(({ id }) => id === (medicine?.shelf ?? selected));
  const locked = shelf && isLocked(shift, shelf.id);

  return (
    <>
      <PageHeading title="Dispensary">
        Shelves are labelled. Some of the labels are true.
      </PageHeading>
      <div className="grid items-start gap-4 md:grid-cols-2">
        <Card title="Shelves">
          <Tree
            controller={shelfTree}
            aria-label="Shelves"
            items={treeItems}
            value={selected}
            onValueChange={setSelected}
            defaultExpanded={["tinctures"]}
            className="w-full max-w-none"
          >
            {treeItems.map((shelf) => (
              <TreeItem key={shelf.value} value={shelf.value}>
                <TreeItemLabel className="font-semibold">
                  <TreeItemIndicator />
                  {shelf.label}
                  {shelf.locked &&
                    (shift.safeOpen ? (
                      <LockOpen
                        aria-label="Unlocked"
                        className="ms-auto size-4"
                      />
                    ) : (
                      <Lock aria-label="Locked" className="ms-auto size-4" />
                    ))}
                </TreeItemLabel>
                <TreeGroup>
                  {shelf.children.map((item) => (
                    <TreeItem key={item.value} value={item.value}>
                      <TreeItemLabel>
                        {item.label}
                        <span className="ms-auto font-mono text-sm">
                          {shift.stock[item.value]}
                        </span>
                      </TreeItemLabel>
                    </TreeItem>
                  ))}
                </TreeGroup>
              </TreeItem>
            ))}
          </Tree>
        </Card>
        {locked ? (
          <SafeCard onUnlock={() => shelfTree.focus(shelf.id)} />
        ) : medicine ? (
          <MedicineCard key={medicine.id} medicine={medicine} />
        ) : (
          <Card title="Nothing picked">
            <p>Open a shelf and choose a medicine.</p>
          </Card>
        )}
      </div>
    </>
  );
}
