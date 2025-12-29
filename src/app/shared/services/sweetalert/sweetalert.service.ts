import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class SweetalertService {


  sweetaler(
    text: string,
    confirmButtonText: string,
    CANCELLED: string,
    CANCEL_MESSAGE: string,
    DoneSuccess: string,
    withInput = false
  ): Promise<{ confirmed: boolean; inputValue?: string }> {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'me-2 btn btn-danger',
      },
      buttonsStyling: false,
    });

    return swalWithBootstrapButtons
      .fire({
        title: "هل أنت متأكد؟",
        text,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText,
        cancelButtonText: "لا، إلغاء!",
        reverseButtons: true,
        input: withInput ? 'textarea' : undefined,
        inputPlaceholder: withInput ? 'اكتب سبب الرفض هنا...' : undefined,
        inputValidator: (value: any) => {
          if (withInput && !value) {
            return 'سبب الرفض مطلوب';
          }
          return null;
        },
      })
      .then((result) => {
        if (result.isConfirmed) {
          swalWithBootstrapButtons.fire("تم", DoneSuccess, 'success');
          return { confirmed: true, inputValue: result.value };
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          swalWithBootstrapButtons.fire(CANCELLED, CANCEL_MESSAGE, 'error');
          return { confirmed: false };
        }
        return { confirmed: false };
      });
  }


  deleteBtn(): Promise<{ confirmed: boolean }> {
    if (typeof window === 'undefined') {
      return Promise.resolve({ confirmed: false });
    }
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'me-2 btn btn-danger'
      },
      buttonsStyling: false
    })

    return swalWithBootstrapButtons.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, cancel!',
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        swalWithBootstrapButtons.fire(
          'Deleted!',
          'Your file has been deleted.',
          'success'
        )
        return { confirmed: true };
      } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
      ) {
        swalWithBootstrapButtons.fire(
          'Cancelled',
          'Your imaginary file is safe :)',
          'error'
        )
        return { confirmed: false };
      }
      return { confirmed: false };
    })
  }

  sweetAlert(title: string) {
    Swal.fire(title);
  }

}
