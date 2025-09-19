Rails.application.routes.draw do
  resources :posts

  # Root route to the posts index page (optional, since frontend is React)
  root "posts#index"

  # Health check endpoint
  get "up" => "rails/health#show", as: :rails_health_check

  # Other routes can go here...
end
