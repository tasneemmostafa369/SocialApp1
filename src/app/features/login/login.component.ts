import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterLink,RouterLinkActive],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  private readonly authService=inject(AuthService);
  private readonly router=inject(Router);
  msgError:string="";
  loading:boolean=false;
  registerSubscribe:Subscription=new Subscription

  loginForm:FormGroup=new FormGroup({
    login:new FormControl('',[Validators.required,Validators.minLength(3)]),
    password:new FormControl('',[Validators.required,
      Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)
    ]),
  })


  showPassword(e:HTMLInputElement):void{
    if(e.type==="password"){
      e.type="text"
    }
    else{
      e.type="password"
    }
  }


  submitForm():void{
    if(this.loginForm.valid){
      this.loading=true
      this.registerSubscribe.unsubscribe()

      this.registerSubscribe= this.authService.signIn(this.loginForm.value).subscribe({
        next:(res)=>{
          if(res.success){
            console.log(res);
            // token
            localStorage.setItem("socialToken",res.data.token)
            localStorage.setItem("socialUser",JSON.stringify(res.data.user))
            // navigate feed
            this.router.navigate(['/feed'])
          }
          
        },
        error:(err:HttpErrorResponse)=>{
         this.msgError= err.error.message
          this.loading=false
        },
        complete:()=>{
          this.loading=false
        }
      })

    }
    else{
      this.loginForm.markAllAsTouched()
    }
    
  }

}
