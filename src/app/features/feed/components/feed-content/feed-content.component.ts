import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/auth/services/posts.service';
import { Post } from '../../../../core/models/post.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommentPostComponent } from "./comment-post/comment-post.component";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-feed-content',
  imports: [ReactiveFormsModule, CommentPostComponent, RouterLink],
  templateUrl: './feed-content.component.html',
  styleUrl: './feed-content.component.css',
})
export class FeedContentComponent implements OnInit {

  private readonly postsService = inject(PostsService)
  content: FormControl = new FormControl("")
  privacy: FormControl = new FormControl("public")
  postList: Post[] = []
  postId: string = ""
  userName: string = ""
  userImage: string = ""
  saveFile!: File | null
  imgUrl: string | ArrayBuffer | null | undefined
  openedStates: boolean[] = [];
  isUpdatePost: boolean = false;
  currentPostId: string = '';



  ngOnInit(): void {
    this.getAllpostsData()
    this.postId = JSON.parse(localStorage.getItem("socialUser")!)?._id
    this.userName = JSON.parse(localStorage.getItem("socialUser")!)?.name
    this.userImage = JSON.parse(localStorage.getItem("socialUser")!)?.image
  }



  getAllpostsData(): void {
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        console.log(res.data.posts);
        this.postList = res.data.posts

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
  removeImage(): void {
    this.imgUrl = null;
    this.saveFile = null;

  }

  // submitForm(e: Event, form: HTMLFormElement): void {
  //   e.preventDefault()

  //   const formData = new FormData()

  //   if (this.content.value) {
  //     formData.append("body", this.content.value)
  //   }
  //   if (this.privacy.value) {
  //     formData.append("privacy", this.privacy.value)
  //   }
  //   if (this.saveFile) {
  //     formData.append("image", this.saveFile)
  //   }

  //   this.postsService.createPosts(formData).subscribe({
  //     next: (res) => {
  //       console.log(res);
  //       if (res.success) {
  //         form.reset()
  //         this.imgUrl = ""
  //         this.getAllpostsData()
  //       }

  //     },
  //     error: (err) => {
  //       console.log(err);

  //     }
  //   })
  // }
  submitForm(e: Event, form: HTMLFormElement): void {
    e.preventDefault();

    const formData = new FormData();

    if (this.content.value) {
      formData.append("body", this.content.value);
    }
    if (this.privacy?.value) {
      formData.append("privacy", this.privacy.value);
    }
    if (this.saveFile) {
      formData.append("image", this.saveFile);
    }

    if (this.isUpdatePost) {
      this.postsService.updatePost(this.currentPostId, formData).subscribe({
        next: (res) => {
          console.log("Post Updated:", res);
          if (res.success) {
            this.handlePostSuccess(form);
          }
        },
        error: (err) => console.log(err)
      });
    }
    else {
      this.postsService.createPosts(formData).subscribe({
        next: (res) => {
          console.log("Post Created:", res);
          if (res.success) {
            this.handlePostSuccess(form);
          }
        },
        error: (err) => console.log(err)
      });
    }
  }

  handlePostSuccess(form: HTMLFormElement): void {
    form.reset();
    this.imgUrl = "";
    this.saveFile = null;
    this.isUpdatePost = false;
    this.currentPostId = "";
    this.getAllpostsData();
  }

  deletePostItem(postId: string): void {
    this.postsService.deletePost(postId).subscribe({
      next: (res) => {
        console.log(res);
        if (res.success) {
          this.getAllpostsData()
        }

      },
      error: (err) => {
        console.log(err);

      }
    })
  }


  setUpdatePost(post: any): void {
    this.isUpdatePost = true;
    this.currentPostId = post._id;

    this.content.setValue(post.body);
    if (this.privacy) {
      this.privacy.setValue(post.privacy);
    }

    if (post.image) {
      this.imgUrl = post.image;
    }


  }



}
