namespace :messages do
  desc "Delete all expired and viewed messages"
  task cleanup: :environment do
    MessageCleanupJob.perform_now
  end
end
