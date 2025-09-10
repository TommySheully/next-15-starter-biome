import { useAtom } from "jotai";
import { atomWithDefault } from "jotai/utils";
import { ActiveRowState } from "../types";

const activeRowAtom = atomWithDefault<ActiveRowState>(() => ({
	row: null,
	index: 0,
}));

export const useCustomTableActiveRow = () => {
	return useAtom(activeRowAtom);
};
