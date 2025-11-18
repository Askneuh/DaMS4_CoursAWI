import { Student } from "../interface/student"
import { signalStore, withState, withComputed, withMethods, patchState, PartialStateUpdater } from '@ngrx/signals';
import { computed } from "@angular/core";


export interface StudentListState {
    students: Student[]
    isLoading: boolean
    filter: { query: string; order: 'asc' | 'desc' }
}

const initialState: StudentListState = {
 students: [],
 isLoading: false,
 filter: { query: ''
 , order: 'asc' },
}


function patchAddStudent(student: Student):
    PartialStateUpdater<{ students: Student[] }> {
    return (state) => ({ students: [...state.students, student] })
}
function patchRemoveStudent(student: Student):
    PartialStateUpdater<{ students: Student[] }> {
    return (state) => ({ students: state.students.filter(
        item => item.id !== student.id )
    })
}
function patchSetFilter(
    partial: Partial<StudentListState['filter']> ):
    PartialStateUpdater<{ filter: StudentListState['filter'] }> {
    return (state) => ({
        filter: { ...state.filter, ...partial } })
}

export const useStudentListStore = signalStore(
    { providedIn: 'root' },
    withState<StudentListState>(initialState),
    withComputed(({ students }) => ({
        studentsCount: computed(() => students().length),
    })),
    withMethods((store) => ({ // retourne un objet contenant les méthodes
        // construit ainsi l'API publique du store
        addStudent(s: Student) {
            patchState(store, patchAddStudent(s)) 
        },

        removeStudent(id: number) {
            patchState(store, patchRemoveStudent({ id } as Student))
        },

        setFilter(partial: Partial<StudentListState['filter']>) {
            patchState(store, patchSetFilter(partial)) 
        },

        setLoading(isLoading: boolean) {
            patchState(store, { isLoading }) 
        },

        deleteAll() { patchState(store, { students: [] }) 
        }
    }))
)