import { Component, inject, Input, OnInit } from '@angular/core';
import { CommentsService } from './comments.service';
import { Comment } from './comment.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-comment-post',
  imports: [ReactiveFormsModule],
  templateUrl: './comment-post.component.html',
  styleUrl: './comment-post.component.css',
})
export class CommentPostComponent implements OnInit {

  private readonly commentsService = inject(CommentsService)
  content: FormControl = new FormControl("")
  saveFile!: File | null
  imgUrl: string | ArrayBuffer | null | undefined
  userId: string = ''
  isUpdate: boolean = false;
  currentCommentId: string = '';

  @Input() postId: string = ""
  commentList: Comment[] = []

  ngOnInit(): void {
    this.getCommentPost()
    this.userId = JSON.parse(localStorage.getItem("socialUser")!)?._id

  }

  getCommentPost(): void {
    this.commentsService.getPostComment(this.postId).subscribe({
      next: (res) => {
        console.log(res);
        this.commentList = res.data.comments

      },
      error: (err) => {
        console.log(err);

      }
    })
  }

  changeImage(e: Event): void {
    // fils
    const input = e.target as HTMLInputElement
    if (input.files && input.files.length > 0) {
      console.log(input.files[0]);
      this.saveFile = input.files[0]

      // show file in html
      const fileReder = new FileReader()
      fileReder.readAsDataURL(this.saveFile)
      fileReder.onload = (e: ProgressEvent<FileReader>) => {
        this.imgUrl = e.target?.result
      }


    }


  }

  // submitComment(e: Event, form: HTMLFormElement): void {
  //   e.preventDefault()

  //   const formData = new FormData()

  //   if (this.content.value) {
  //     formData.append("content", this.content.value)
  //   }
  //   if (this.saveFile) {
  //     formData.append("image", this.saveFile)
  //   }

  //   this.commentsService.createComment(this.postId,formData).subscribe({
  //     next: (res) => {
  //       console.log(res);
  //       if (res.success) {
  //         form.reset()
  //         this.imgUrl = ""
  //         this.getCommentPost()
  //       }

  //     },
  //     error: (err) => {
  //       console.log(err);

  //     }
  //   })
  // }
  submitComment(e: Event, form: HTMLFormElement): void {
    e.preventDefault();

    const formData = new FormData();
    if (this.content.value) {
      formData.append("content", this.content.value);
    }
    if (this.saveFile) {
      formData.append("image", this.saveFile);
    }

    // update
    if (this.isUpdate) {
      this.commentsService.updateComment(this.postId, this.currentCommentId, formData).subscribe({
        next: (res) => {
          console.log("Updated:", res);
          this.handleSuccess(form);
        },
        error: (err) => console.log(err)
      });
    }
    else {
      this.commentsService.createComment(this.postId, formData).subscribe({
        next: (res) => {
          console.log("Created:", res);
          if (res.success) {
            this.handleSuccess(form);
          }
        },
        error: (err) => console.log(err)
      });
    }
  }

  handleSuccess(form: HTMLFormElement): void {
    form.reset();
    this.imgUrl = "";
    this.saveFile = null;
    this.isUpdate = false;
    this.currentCommentId = "";
    this.getCommentPost();
  }

  removeImage(): void {
    this.imgUrl = null;
    this.saveFile = null;

  }

  deleteComment(postId: string, commentId: string): void {
    this.commentsService.deleteComment(postId, commentId).subscribe({
      next: (res) => {
        console.log(res);
        this.commentList = this.commentList.filter(comment => comment._id !== commentId);


        if (res.success) {
          this.getCommentPost()
        }

      },

    })
  }





  setUpdateComment(comment: any): void {
    this.isUpdate = true;
    this.currentCommentId = comment._id;

    this.content.setValue(comment.content);
    if (comment.image) {
      this.imgUrl = comment.image;
    }

    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
}
