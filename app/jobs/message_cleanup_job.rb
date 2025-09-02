# Background job that deletes expired and viewed messages
# Runs on a recurring schedule via Solid Queue
class MessageCleanupJob < ApplicationJob
  queue_as :default

  def perform
    # Uses the Message.expired scope, matches messages that are past their
    # expiry time OR have already been viewed (one-time access enforced)
    deleted = Message.expired.destroy_all

    Rails.logger.info "MessageCleanupJob: deleted #{deleted.count} expired messages"
  end
end
