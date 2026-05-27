import type { JSX } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./app/AppLayout";
import { AccordionPage } from "./pages/AccordionPage";
import { AutocompletePage } from "./pages/AutocompletePage";
import { CarouselPage } from "./pages/CarouselPage";
import { DropdownPage } from "./pages/DropdownPage";
import { ModalPage } from "./pages/ModalPage";
import { TabsPage } from "./pages/TabsPage";

export default function App(): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/tabs" replace />} />
          <Route path="tabs" element={<TabsPage />} />
          <Route path="accordion" element={<AccordionPage />} />
          <Route path="autocomplete" element={<AutocompletePage />} />
          <Route path="carousel" element={<CarouselPage />} />
          <Route path="dropdown" element={<DropdownPage />} />
          <Route path="modal" element={<ModalPage />} />
          <Route path="*" element={<Navigate to="/tabs" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
